// Somente para a branch de teste. Nenhuma chamada externa.
module.exports = (_req, res) => res.status(410).json({message: 'API desativada no modo de teste offline.'});
