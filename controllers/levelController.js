const {
    getAllLevels,
    createLevel,
    updateLevel,
    deleteLevel,
} = require("../models/levelModel");

// get all levels
exports.getLevels = (req, res) => { 
    getAllLevels(req.query, (err, results) => {
        if (err) return res.status(500).json({ err });
        res.json(results).status(200);
    });
};

// add a new level
exports.addLevel = (req, res) => {
    const { level_name, level_status } = req.body;

    if (!level_name)
        return res.status(400).json({ message: "level_name is required" });

    createLevel({ level_name, level_status }, (err, result) => {
        if (err) return res.status(500).json({ err });
        res.status(201).json({
            message: "Level created",
            levelId: result.insertId,
        });
    });
};

// edit an existing level
exports.editLevel = (req, res) => {
    const id = req.params.id;
    const { level_name, level_status } = req.body;

    updateLevel(id, { level_name, level_status }, (err, result) => {
        if (err) return res.status(500).json({ err });
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Designation not found or no changes applied" });
        }

        res.json({ message: "Level updated" }).status(200);
    });
};

// remove a level
exports.removeLevel = (req, res) => {
    const id = req.params.id;
    deleteLevel(id, (err, result) => {
        if (err) return res.status(500).json({ err });
        res.json({ message: "Level deleted" }).status(200);
    });
};
