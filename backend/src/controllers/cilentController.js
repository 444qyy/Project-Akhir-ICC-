import { createClient, getClient, updateClient, deleteClient, searchClient } from "../services/clientServices.js"

export const clientController = {
    create: async (req, res) => {
        try {
            const newClient = await createClient(req.body);
            res.status(201).json(newClient);
        } catch (error) {
            res.status(500).json({error: error.message});

        }
    },
    get: async (req, res) => {
        try {
            const client = await getClient();
            res.status(200).json(client);
        }catch (error) {
            res.status(500).json({error: error.message})

        }
    },
    update: async (req, res) => {
        try{
            const updatedClient = await updateClient(req.params.id, req.body);
            res.status(200).json(updatedClient)
        }catch (error) {
            res.status(500).json({error: error.message})
        }
    },
    delete: async(req, res) => {
        try {
            const deletedClient = await deleteClient(req.params.id);
            res.status(200).json(deletedClient)
        }catch (error) {
            res.status(500).json({error: error.message})

        }
    },
    search: async (req, res) => {
        try {
            const { name } = req.query;
            if (!name) {
                return res.status(400).json({error: "Parameter 'name' is required"});
            }
            const client = await searchClient(name);
            res.status(200).json(client);
        } catch (error) {
            res.status(500).json({error: error.message})
        }
    },
}