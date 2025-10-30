module.exports = (sequelize, DataTypes) => {
  const Song = sequelize.define("Song", {
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    duration: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    genre: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  });

  Song.associate = (models) => {
    Song.belongsTo(models.Artist, {
      foreignKey: {
        allowNull: true, // allow songs without artist
        name: "ArtistId",
      },
      onDelete: "SET NULL",
      onUpdate: "CASCADE",
    });

    Song.belongsTo(models.Album, {
      foreignKey: {
        allowNull: true, // allow songs without album
        name: "AlbumId",
      },
      onDelete: "SET NULL",
      onUpdate: "CASCADE",
    });
  };

  return Song;
};
