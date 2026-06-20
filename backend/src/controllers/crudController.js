function createCrudController(Model, resourceName) {
  return {
    async list(req, res, next) {
      try {
        const items = await Model.find().sort({ createdAt: -1 });
        return res.json(items);
      } catch (error) {
        return next(error);
      }
    },

    async get(req, res, next) {
      try {
        const item = await Model.findById(req.params.id);
        if (!item) {
          return res.status(404).json({ error: `${resourceName} nao encontrado.` });
        }
        return res.json(item);
      } catch (error) {
        return next(error);
      }
    },

    async create(req, res, next) {
      try {
        const item = await Model.create(req.body);
        return res.status(201).json(item);
      } catch (error) {
        return next(error);
      }
    },

    async update(req, res, next) {
      try {
        const item = await Model.findByIdAndUpdate(req.params.id, req.body, {
          new: true,
          runValidators: true,
        });
        if (!item) {
          return res.status(404).json({ error: `${resourceName} nao encontrado.` });
        }
        return res.json(item);
      } catch (error) {
        return next(error);
      }
    },

    async remove(req, res, next) {
      try {
        const item = await Model.findByIdAndDelete(req.params.id);
        if (!item) {
          return res.status(404).json({ error: `${resourceName} nao encontrado.` });
        }
        return res.status(204).send();
      } catch (error) {
        return next(error);
      }
    },
  };
}

module.exports = createCrudController;
