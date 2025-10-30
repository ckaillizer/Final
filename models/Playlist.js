module.exports = (sequelize, DataTypes) =>{
    const Playlist = sequelize.define("Playlist",{
        name:{
            type:DataTypes.STRING,
            allowNull:false
        },
        description:{
            type:DataTypes.STRING,
            allowNull:false
        },
        createdAt:{
            type:DataTypes.DATE,
            allowNull:false
        }
        
    });
     Playlist.associate = (models) =>{
        Playlist.hasMany(models.Song);
    };
    return Playlist
}