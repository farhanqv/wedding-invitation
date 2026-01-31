const Sequelize = require('sequelize');

module.exports = function(sequelize, DataTypes) {
  return sequelize.define('love_stories', {
    story_id: {
      type: DataTypes.UUID,
      allowNull: false,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    invitation_id: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'invitations',
        key: 'invitation_id'
      }
    },
    story_order: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    title: {
      type: DataTypes.STRING(200),
      allowNull: true
    },
    text_content: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    picture_url: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    story_date: {
      type: DataTypes.DATEONLY,
      allowNull: true
    }
  }, {
    sequelize,
    tableName: 'love_stories',
    schema: 'public',
    timestamps: true,  // Enable timestamps
    underscored: true,
    indexes: [
      {
        name: "love_story_pkey",
        unique: true,
        fields: [{ name: "story_id" }]
      }
    ]
  });
};
