const Client = require("../models/clientModal");

exports.createClient = (req, res) => {
    const data = req.body;
    if (!data.client_name || !data.client_email || !data.client_domain || !data.refer_id || !data.level_id || !data.state_id || !data.district_id || !data.taluk_id || !data.gp_id || !data.ward_name) {
        return res.status(400).json({ error: "Missing required fields" });
    }
    Client.createClient(data, (err, result) => {
        if (err) return res.status(500).json({ error: err });
        res.status(201).json({
            message: "Client created",
            client_id: result.insertId,
        });
    });
};

exports.getAllClients = (req, res) => {
    Client.getAllClients(req.query, (err, rows) => {
        if (err) return res.status(500).json({ error: err });
        res.status(200).json({ clients: rows });
    });
};

exports.updateClient = (req, res) => {
    Client.updateClient(req.params.id, req.body, (err) => {
        if (err) return res.status(500).json({ error: err });
        res.status(200).json({ message: "Client updated" });
    });
};

exports.deleteClient = (req, res) => {
    Client.deleteClient(req.params.id, (err) => {
        if (err) return res.status(400).json({ error: err.message || err });
        res.status(200).json({ message: "Client deleted" });
    });
};
