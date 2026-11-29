const projects = require('../Models/projectSchema')//import project schema
//Add project logic
exports.addProject = async (req, res) => {
    console.log("inside the add project method");
    const { title, language, github, livelink, overview } = req.body
    const projectImage = req.file.filename
    const userId = req.payload
    console.log(title, language, github, livelink, overview, projectImage);
    console.log(userId);
    try {
        const existingProject = await projects.findOne({ github })
        if (existingProject) {
            res.status(404).json("project already exist")
        }
        else {
            const newProject = new projects({ title, language, github, livelink, overview, projectImage, userId })
            await newProject.save()
            res.status(200).json(newProject)
        }
    }
    catch (err) {
        res.status(401).json({ message: err.message })
    }




}
//1 get a particular project details
exports.getAProject = async (req, res) => {
    //get userid
    const userId = req.payload
    try {
        const AProject = await projects.find({ userId })
        if (AProject) {
            res.status(200).json(AProject)
        }
        else {
            res.status(401).json("can't find project");
        }
    }
    catch (err) {
        res.status(500).json({ message: err.message })
    }
}

//2 get 3 project details for home page
exports.getHomeProjects = async (req, res) => {


    try {
        const HomeProject = await projects.find().limit(3)
        if (HomeProject) {
            res.status(200).json(HomeProject)
        }
        else {
            res.status(401).json("can't find project");
        }
    }
    catch (err) {
        res.status(500).json({ message: err.message })
    }
}

//3 get all project details
exports.getAllUserProjects = async (req, res) => {

    const searchKey = req.query.search
    console.log(searchKey);
    //case sensitive and searching project
    let query = {}
    if(searchKey)
    {
        query.language={ $regex: searchKey, $options: "i" }

    }




    try {
        const AllUserProject = await projects.find(query)
        if (AllUserProject) {
            res.status(200).json(AllUserProject)
        }
        else {
            res.status(401).json("can't find project");
        }
    }
    catch (err) {
        res.status(500).json({ message: err.message })
    }
}
//4  delete user project
exports.deleteUserProject = async (req, res) => {
    const { pid } = req.params //get project id
    try {
        const deleteUserProject = await projects.findOneAndDelete({ _id: pid })
        //creates a findOneAndDelete query: atomically finds the given document, deletes it, and returns the document as it was before deletion.
        res.status(200).json(deleteUserProject)


    }
    catch (err) {
        res.status(401).json({ message: err.message });

    }

}
//5 update user project

exports.updateUserProject = async (req, res) => {
    try {

        // Get project details from request body
        const {
            title,
            language,
            github,
            livelink,
            overview,
            projectImage
        } = req.body;

        // Get logged-in user ID from JWT middleware
        const userID = req.payload;

        // Get project ID from URL
        const { pid } = req.params;

        // Check image
        const uploadImage = req.file
            ? req.file.filename
            : projectImage;

        // Find project and update
        const result = await projects.updateOne(
            {
                _id: pid,
                userId: userID
            },
            {
                $set: {
                    title,
                    language,
                    github,
                    livelink,
                    overview,
                    projectImage: uploadImage
                }
            }
        );

        // Check project exists
        if (result.matchedCount === 0) {
            return res.status(404).json({
                message: "Project not found"
            });
        }

        // Check whether any changes happened
        if (result.modifiedCount === 0) {
            return res.status(200).json({
                message: "No changes detected",
                modifiedCount: 0
            });
        }

        // Success response
        res.status(200).json({
            message: "Project updated successfully",
            modifiedCount: 1
        });

    }
    catch (err) {

        res.status(500).json({
            message: err.message
        });

    }
};


