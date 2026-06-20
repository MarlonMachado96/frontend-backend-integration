import { useCallback, useEffect, useState } from 'react';
import { getErrorMessage } from '../api/axios';
import { useToast } from '../context/ToastContext';
import {
  listUsers,
  createUser,
  updateUser,
  deleteUser,
} from '../services/userService';

const emptyForm = {
  name: '',
  email: '',
  password: '',
  role: 'user',
};

export default function Users() {
  const { success, error } = useToast();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    try {
      const data = await listUsers();
      setUsers(data);
    } catch (err) {
      if (err.response?.status === 403) {
        error('Acesso negado. Permissão insuficiente.');
      } else {
        error(getErrorMessage(err));
      }
    } finally {
      setLoading(false);
    }
  }, [error]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const openCreate = () => {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(true);
  };

  const openEdit = (user) => {
    setForm({
      name: user.name || '',
      email: user.email || '',
      password: '',
      role: user.role || 'user',
    });
    setEditingId(user.id);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    const payload = {
      name: form.name,
      email: form.email,
      role: form.role,
    };
    if (form.password) {
      payload.password = form.password;
    }

    try {
      if (editingId) {
        await updateUser(editingId, payload);
        success('Usuário atualizado com sucesso!');
      } else {
        if (!form.password) {
          error('Senha é obrigatória para novo usuário.');
          setSaving(false);
          return;
        }
        await createUser({ ...payload, password: form.password });
        success('Usuário cadastrado com sucesso!');
      }
      closeForm();
      fetchUsers();
    } catch (err) {
      if (err.response?.status === 403) {
        error('Acesso negado. Permissão insuficiente.');
      } else {
        error(getErrorMessage(err));
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Remover o usuário "${name}"?`)) return;
    try {
      await deleteUser(id);
      success('Usuário removido com sucesso!');
      fetchUsers();
    } catch (err) {
      if (err.response?.status === 403) {
        error('Acesso negado. Permissão insuficiente.');
      } else {
        error(getErrorMessage(err));
      }
    }
  };

  const adminCount = users.filter((u) => u.role === 'admin').length;

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-10">
        <div>
          <h1 className="spx-page-title">Usuários</h1>
          <p className="spx-page-sub">Controle de acesso · administradores</p>
        </div>
        <button type="button" onClick={openCreate} className="spx-btn-primary">
          + Novo Usuário
        </button>
      </div>

      {!loading && users.length > 0 && (
        <div className="grid grid-cols-2 gap-px bg-white/10 mb-10">
          <div className="spx-stat bg-black">
            <p className="spx-stat-value">{users.length}</p>
            <p className="spx-stat-label">Total de operadores</p>
          </div>
          <div className="spx-stat bg-black">
            <p className="spx-stat-value">{adminCount}</p>
            <p className="spx-stat-label">Administradores</p>
          </div>
        </div>
      )}

      {showForm && (
        <div className="spx-panel mb-10">
          <div className="spx-panel-header">
            <h2 className="spx-section-title mb-0">
              {editingId ? 'Editar Usuário' : 'Cadastrar Usuário'}
            </h2>
          </div>
          <form onSubmit={handleSubmit} className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
            <div>
              <label className="spx-label">Nome</label>
              <input name="name" value={form.name} onChange={handleChange} required className="spx-input" />
            </div>
            <div>
              <label className="spx-label">E-mail</label>
              <input name="email" type="email" value={form.email} onChange={handleChange} required className="spx-input" />
            </div>
            <div>
              <label className="spx-label">
                Senha {editingId && <span className="normal-case tracking-normal text-zinc-700">(opcional)</span>}
              </label>
              <input
                name="password"
                type="password"
                value={form.password}
                onChange={handleChange}
                required={!editingId}
                className="spx-input"
              />
            </div>
            <div>
              <label className="spx-label">Perfil</label>
              <select name="role" value={form.role} onChange={handleChange} className="spx-select">
                <option value="user">Usuário</option>
                <option value="admin">Administrador</option>
              </select>
            </div>
            <div className="md:col-span-2 flex gap-4 pt-4">
              <button type="submit" disabled={saving} className="spx-btn-primary">
                {saving ? 'Salvando...' : editingId ? 'Atualizar' : 'Cadastrar'}
              </button>
              <button type="button" onClick={closeForm} className="spx-btn-ghost">
                Cancelar
              </button>
            </div>
          </form>
        </div>
      )}

      {loading ? (
        <div className="flex items-center justify-center py-24">
          <p className="spx-loader">Carregando operadores...</p>
        </div>
      ) : users.length === 0 ? (
        <div className="spx-panel text-center py-20 px-6">
          <p className="spx-display text-sm text-zinc-500">Nenhum operador cadastrado</p>
        </div>
      ) : (
        <div className="spx-table-wrap">
          <table className="spx-table">
            <thead>
              <tr>
                <th>Nome</th>
                <th className="hidden sm:table-cell">E-mail</th>
                <th>Perfil</th>
                <th className="hidden md:table-cell">Criado em</th>
                <th className="text-right">Ações</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td className="font-medium text-white">{user.name}</td>
                  <td className="text-zinc-500 hidden sm:table-cell">{user.email}</td>
                  <td>
                    <span className="spx-badge text-zinc-400">
                      <span className={`spx-badge-dot ${user.role === 'admin' ? 'bg-white' : 'bg-zinc-600'}`} />
                      {user.role}
                    </span>
                  </td>
                  <td className="spx-mono text-xs text-zinc-600 hidden md:table-cell">
                    {new Date(user.createdAt).toLocaleDateString('pt-BR')}
                  </td>
                  <td className="text-right">
                    <div className="flex items-center justify-end gap-4">
                      <button type="button" onClick={() => openEdit(user)} className="spx-btn-link">
                        Editar
                      </button>
                      <button type="button" onClick={() => handleDelete(user.id, user.name)} className="spx-btn-danger">
                        Remover
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
