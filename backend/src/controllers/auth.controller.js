export default function createAuthController(service) {
  return {
    register: async (req, res) => res.status(201).json(await service.register(req.body)),
    login: async (req, res) => res.json(await service.login(req.body)),
    me: async (req, res) => res.json(await service.currentUser(req.user.id)),
    updateMe: async (req, res) => res.json(await service.updateProfile(req.user.id, req.body)),
  }
}
