import plantModel from '../model/plantModel.js'

const getAll = async (req, res) => {
    const types = await plantModel.getAll();
    res.json(types);
};
 
 
 const create = async (req,res) => {
    const { nome, preco, quantidade, id_tipos } = req.body;

    if (!nome || !preco || !quantidade || !id_tipos) {
        return res.status(400).json({
            message: 'Todos os campos são obrigatórios'
        });
    }

    const newPlant = await plantModel.create(nome, preco, quantidade, id_tipos);
    res.status(201).json(newPlant);
};
 
const remove = async (req, res) => {
    const deletedPlant = await plantModel.remove(req.params.id);

if (!deletedPlant) {
    return res.status(404).json({
        message: 'Tipo não encontrado'
    });
}

res.status(200).json({
    message: 'Tipo deletado com sucesso',
    deletedPlant
});
}

const getById = async (req, res) => {

    const plant = await plantModel.getById(
        req.params.id
    );

    if (!plant) {
        return res.status(404).json({
            message: 'Planta não encontrada'
        });
    }
res.status(200).json(plant);
};

const update = async (req, res) => {

    const {nome, preco, quantidade, id_tipos} = req.body;

    if (!nome || !preco || !quantidade || !id_tipos) {
        return res.status(400).json({
            message: 'Todos os caompo são obrigatorios'
        });
    }

    const updatedPlant = await plantModel.update(
        req.params.id, nome, preco, quantidade, id_tipos
    );

    if (!updatedPlant) {
        return res.status(404).json({
            message: 'Planta não encontrada'
        });
    }
    res.status(200).json(updatedPlant);
};

export default { getAll, create, remove, getById, update};