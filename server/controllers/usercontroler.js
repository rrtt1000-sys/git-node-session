const User = require("../models/users");
const getfab = async (req, res) => {
    const { id } = req.params; 
    const user = await User.findById(id).populate("favorites").exec()
    
    // res.json(user.favorites)
}

const updateuser = async (req, res) => {
    const { id } = req.params;
    const { idd } = req.body; 
    try {
       
        const onuser = await User.findById(id).exec();

      
        if (!onuser) {
            return res.status(404).json({ message: 'User not found' });
        }

       
        if (!onuser.favorites) {
            onuser.favorites = [];
        }
        if (!onuser.favorites.includes(idd)) {
            onuser.favorites.push(idd);
        }
        await onuser.save();
        const updatedUser = await User.findById(id).populate('favorites').exec();
        console.log("הצליח");
        res.json(updatedUser.favorites);
        console.log("הצליח");
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error updating user data' });
    }
};
const deletefav = async (req, res) => {
    const { id } = req.params
    const { apartid } = req.body
    const onuser = await User.findById(id).exec();
    const fav=onuser.favorites
    console.log(fav);
    const update=fav.filter((p)=> p.toString()!==apartid)
    console.log(update);
    onuser.favorites=update
    await onuser.save();
   
    const updatedUser = await User.findById(id).populate('favorites').exec();
    console.log("הצליח");
    console.log(updatedUser.favorites);
    
    res.json(updatedUser.favorites);


}

module.exports = { updateuser, deletefav, getfab };