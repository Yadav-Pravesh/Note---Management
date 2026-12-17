export default function createNotesController(service, storageMode) {
  return {
    health: (_req, res) => res.json({ status: 'ok', storage: storageMode }),
    list: async (req, res) => res.json(await service.list(req.user.id)),
    get: async (req, res) => res.json(await service.findById(req.params.id, req.user.id)),
    create: async (req, res) => res.status(201).json(await service.create(req.user.id, req.body)),
    update: async (req, res) => res.json(await service.update(req.params.id, req.user.id, req.body)),
    remove: async (req, res) => {
      await service.delete(req.params.id, req.user.id)
      res.status(204).end()
    },
  }
}
