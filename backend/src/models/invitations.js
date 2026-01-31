const Sequelize = require('sequelize');

module.exports = function(sequelize, DataTypes) {
  return sequelize.define('invitations', {
    invitation_id: {
      type: DataTypes.UUID,
      allowNull: false,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    user_id: {
      type: DataTypes.UUID,
      allowNull: true,  // NULLABLE for anonymous invitations
      references: {
        model: 'users',
        key: 'user_id'
      }
    },
    // Bride information
    bride_name: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    bride_subtitle: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    bride_instagram: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    bride_facebook: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    bride_twitter: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    bride_youtube: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    // Groom information
    groom_name: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    groom_subtitle: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    groom_instagram: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    groom_facebook: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    groom_twitter: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    groom_youtube: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    // Invitation settings
    theme: {
      type: DataTypes.STRING(50),
      allowNull: true,
      defaultValue: 'classic'
    },
    gift: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    rsvp: {
      type: DataTypes.STRING(20),
      allowNull: true
    },
    streaming_url: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    instagram_story: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    quote_text: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    quote_author: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    settings: {
      type: DataTypes.JSONB,
      allowNull: true,
      defaultValue: {}
    },
    // Music reference
    music_id: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: 'music',
        key: 'id'
      }
    },
    // Metadata
    is_published: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      defaultValue: false
    },
    is_archived: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      defaultValue: false
    },
    view_count: {
      type: DataTypes.INTEGER,
      allowNull: true,
      defaultValue: 0
    },
    // Anonymous invitation support
    is_anonymous: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      defaultValue: false
    },
    session_token: {
      type: DataTypes.STRING(255),
      allowNull: true
    },
    expires_at: {
      type: DataTypes.DATE,
      allowNull: true
    },
    claimed_at: {
      type: DataTypes.DATE,
      allowNull: true
    }
  }, {
    sequelize,
    tableName: 'invitations',
    schema: 'public',
    timestamps: true,
    underscored: true,
    indexes: [
      {
        name: "invitations_pkey",
        unique: true,
        fields: [{ name: "invitation_id" }]
      }
    ]
  });
};
