require('dotenv').config();

const request = require('supertest');
const {
  setupTestDb,
  clearDatabases,
  getApp,
  createAdminAndLogin,
  createUserAndLogin,
  closeConnections,
} = require('./helpers');

describe('Satelite API - Integration Tests', () => {
  let agent;

  beforeAll(async () => {
    await setupTestDb();
    const app = await getApp();
    agent = request(app);
  });

  afterAll(async () => {
    await closeConnections();
  });

  describe('Auth endpoints', () => {
    beforeEach(async () => {
      await clearDatabases();
    });

    describe('POST /api/auth/register', () => {
      it('deve registrar um novo usuario', async () => {
        const res = await agent.post('/api/auth/register').send({
          name: 'Novo Usuario',
          email: 'novo@test.com',
          password: 'Senha1234',
        });

        expect(res.status).toBe(201);
        expect(res.body.email).toBe('novo@test.com');
        expect(res.body.password).toBeUndefined();
      });

      it('deve rejeitar email duplicado', async () => {
        await agent.post('/api/auth/register').send({
          name: 'Usuario 1',
          email: 'dup@test.com',
          password: 'Senha1234',
        });

        const res = await agent.post('/api/auth/register').send({
          name: 'Usuario 2',
          email: 'dup@test.com',
          password: 'Senha1234',
        });

        expect(res.status).toBe(409);
      });

      it('deve rejeitar senha fraca', async () => {
        const res = await agent.post('/api/auth/register').send({
          name: 'Usuario',
          email: 'fraco@test.com',
          password: '123',
        });

        expect(res.status).toBe(400);
      });
    });

    describe('POST /api/auth/login', () => {
      it('deve autenticar com credenciais validas', async () => {
        await agent.post('/api/auth/register').send({
          name: 'Login User',
          email: 'login@test.com',
          password: 'Senha1234',
        });

        const res = await agent.post('/api/auth/login').send({
          email: 'login@test.com',
          password: 'Senha1234',
        });

        expect(res.status).toBe(200);
        expect(res.body.token).toBeDefined();
        expect(res.body.user.email).toBe('login@test.com');
      });

      it('deve rejeitar credenciais invalidas', async () => {
        const res = await agent.post('/api/auth/login').send({
          email: 'inexistente@test.com',
          password: 'Senha1234',
        });

        expect(res.status).toBe(401);
      });
    });
  });

  describe('Users endpoints', () => {
    let adminToken;
    let userToken;

    beforeEach(async () => {
      await clearDatabases();
      adminToken = await createAdminAndLogin(agent);
      userToken = await createUserAndLogin(agent);
    });

    describe('GET /api/users', () => {
      it('deve listar usuarios para admin', async () => {
        const res = await agent
          .get('/api/users')
          .set('Authorization', `Bearer ${adminToken}`);

        expect(res.status).toBe(200);
        expect(Array.isArray(res.body)).toBe(true);
        expect(res.body.length).toBeGreaterThanOrEqual(2);
      });

      it('deve negar acesso para usuario comum', async () => {
        const res = await agent
          .get('/api/users')
          .set('Authorization', `Bearer ${userToken}`);

        expect(res.status).toBe(403);
      });

      it('deve negar acesso sem token', async () => {
        const res = await agent.get('/api/users');
        expect(res.status).toBe(401);
      });
    });

    describe('POST /api/users', () => {
      it('deve criar usuario como admin', async () => {
        const res = await agent
          .post('/api/users')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({
            name: 'Criado Admin',
            email: 'criado@test.com',
            password: 'Senha1234',
            role: 'user',
          });

        expect(res.status).toBe(201);
        expect(res.body.email).toBe('criado@test.com');
      });
    });

    describe('GET /api/users/:id', () => {
      it('deve buscar usuario por id', async () => {
        const listRes = await agent
          .get('/api/users')
          .set('Authorization', `Bearer ${adminToken}`);

        const userId = listRes.body[0].id;

        const res = await agent
          .get(`/api/users/${userId}`)
          .set('Authorization', `Bearer ${adminToken}`);

        expect(res.status).toBe(200);
        expect(res.body.id).toBe(userId);
      });

      it('deve retornar 404 para id inexistente', async () => {
        const res = await agent
          .get('/api/users/9999')
          .set('Authorization', `Bearer ${adminToken}`);

        expect(res.status).toBe(404);
      });
    });

    describe('PUT /api/users/:id', () => {
      it('deve atualizar usuario', async () => {
        const listRes = await agent
          .get('/api/users')
          .set('Authorization', `Bearer ${adminToken}`);

        const user = listRes.body.find((u) => u.email === 'user@test.com');

        const res = await agent
          .put(`/api/users/${user.id}`)
          .set('Authorization', `Bearer ${adminToken}`)
          .send({ name: 'Usuario Atualizado' });

        expect(res.status).toBe(200);
        expect(res.body.name).toBe('Usuario Atualizado');
      });
    });

    describe('DELETE /api/users/:id', () => {
      it('deve remover usuario', async () => {
        const listRes = await agent
          .get('/api/users')
          .set('Authorization', `Bearer ${adminToken}`);

        const user = listRes.body.find((u) => u.email === 'user@test.com');

        const res = await agent
          .delete(`/api/users/${user.id}`)
          .set('Authorization', `Bearer ${adminToken}`);

        expect(res.status).toBe(204);
      });
    });
  });

  describe('Cars endpoints', () => {
    let token;

    beforeEach(async () => {
      await clearDatabases();
      token = await createAdminAndLogin(agent);
    });

    it('POST /api/cars - deve criar carro autenticado', async () => {
      const res = await agent
        .post('/api/cars')
        .set('Authorization', `Bearer ${token}`)
        .send({ brand: 'Toyota', model: 'Corolla', year: 2022, color: 'Prata' });

      expect(res.status).toBe(201);
      expect(res.body.brand).toBe('Toyota');
    });

    it('GET /api/cars - deve listar carros', async () => {
      await agent
        .post('/api/cars')
        .set('Authorization', `Bearer ${token}`)
        .send({ brand: 'Honda', model: 'Civic', year: 2021, color: 'Preto' });

      const res = await agent.get('/api/cars').set('Authorization', `Bearer ${token}`);

      expect(res.status).toBe(200);
      expect(res.body.length).toBe(1);
    });

    it('GET /api/cars/:id - deve buscar carro', async () => {
      const createRes = await agent
        .post('/api/cars')
        .set('Authorization', `Bearer ${token}`)
        .send({ brand: 'Ford', model: 'Ka', year: 2020, color: 'Branco' });

      const res = await agent
        .get(`/api/cars/${createRes.body._id}`)
        .set('Authorization', `Bearer ${token}`);

      expect(res.status).toBe(200);
      expect(res.body.model).toBe('Ka');
    });

    it('PUT /api/cars/:id - deve atualizar carro', async () => {
      const createRes = await agent
        .post('/api/cars')
        .set('Authorization', `Bearer ${token}`)
        .send({ brand: 'VW', model: 'Gol', year: 2019, color: 'Azul' });

      const res = await agent
        .put(`/api/cars/${createRes.body._id}`)
        .set('Authorization', `Bearer ${token}`)
        .send({ color: 'Vermelho' });

      expect(res.status).toBe(200);
      expect(res.body.color).toBe('Vermelho');
    });

    it('DELETE /api/cars/:id - deve remover carro', async () => {
      const createRes = await agent
        .post('/api/cars')
        .set('Authorization', `Bearer ${token}`)
        .send({ brand: 'Fiat', model: 'Uno', year: 2018, color: 'Verde' });

      const res = await agent
        .delete(`/api/cars/${createRes.body._id}`)
        .set('Authorization', `Bearer ${token}`);

      expect(res.status).toBe(204);
    });

    it('deve negar acesso sem token', async () => {
      const res = await agent.get('/api/cars');
      expect(res.status).toBe(401);
    });
  });

  describe('Motorcycles endpoints', () => {
    let token;

    beforeEach(async () => {
      await clearDatabases();
      token = await createAdminAndLogin(agent);
    });

    it('CRUD completo de motos', async () => {
      const createRes = await agent
        .post('/api/motorcycles')
        .set('Authorization', `Bearer ${token}`)
        .send({ brand: 'Honda', model: 'CB500', engineCapacity: 500, year: 2023 });

      expect(createRes.status).toBe(201);
      const id = createRes.body._id;

      const listRes = await agent
        .get('/api/motorcycles')
        .set('Authorization', `Bearer ${token}`);
      expect(listRes.status).toBe(200);
      expect(listRes.body.length).toBe(1);

      const getRes = await agent
        .get(`/api/motorcycles/${id}`)
        .set('Authorization', `Bearer ${token}`);
      expect(getRes.status).toBe(200);

      const updateRes = await agent
        .put(`/api/motorcycles/${id}`)
        .set('Authorization', `Bearer ${token}`)
        .send({ engineCapacity: 600 });
      expect(updateRes.status).toBe(200);
      expect(updateRes.body.engineCapacity).toBe(600);

      const deleteRes = await agent
        .delete(`/api/motorcycles/${id}`)
        .set('Authorization', `Bearer ${token}`);
      expect(deleteRes.status).toBe(204);
    });
  });

  describe('Clothing brands endpoints', () => {
    let token;

    beforeEach(async () => {
      await clearDatabases();
      token = await createAdminAndLogin(agent);
    });

    it('CRUD completo de marcas de roupa', async () => {
      const createRes = await agent
        .post('/api/clothing-brands')
        .set('Authorization', `Bearer ${token}`)
        .send({ name: 'Nike', country: 'EUA', foundedYear: 1964 });

      expect(createRes.status).toBe(201);
      const id = createRes.body._id;

      const listRes = await agent
        .get('/api/clothing-brands')
        .set('Authorization', `Bearer ${token}`);
      expect(listRes.status).toBe(200);
      expect(listRes.body.length).toBe(1);

      const getRes = await agent
        .get(`/api/clothing-brands/${id}`)
        .set('Authorization', `Bearer ${token}`);
      expect(getRes.status).toBe(200);

      const updateRes = await agent
        .put(`/api/clothing-brands/${id}`)
        .set('Authorization', `Bearer ${token}`)
        .send({ country: 'Estados Unidos' });
      expect(updateRes.status).toBe(200);

      const deleteRes = await agent
        .delete(`/api/clothing-brands/${id}`)
        .set('Authorization', `Bearer ${token}`);
      expect(deleteRes.status).toBe(204);
    });
  });

  describe('Health and Swagger', () => {
    it('GET /health - deve retornar status ok', async () => {
      const res = await agent.get('/health');
      expect(res.status).toBe(200);
      expect(res.body.status).toBe('ok');
    });

    it('GET /api-docs.json - deve retornar spec swagger', async () => {
      const res = await agent.get('/api-docs.json');
      expect(res.status).toBe(200);
      expect(res.body.openapi).toBe('3.0.0');
    });
  });
});
