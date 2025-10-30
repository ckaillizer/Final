module.exports = (sequelize, DataTypes) => {
  const Artist = sequelize.define("Artist", {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  });

  Artist.associate = (models) => {
    Artist.hasMany(models.Album);
    Artist.hasMany(models.Song);
  };

  return Artist;
};
