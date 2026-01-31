var DataTypes = require("sequelize").DataTypes;
var _event_schedules = require("./event_schedules");
var _gallery = require("./gallery");
var _guest_lists = require("./guest_lists");
var _invitations = require("./invitations");
var _love_stories = require("./love_stories");
var _music = require("./music");
var _users = require("./users");
var _wishes = require("./wishes");

function initModels(sequelize) {
  var event_schedules = _event_schedules(sequelize, DataTypes);
  var gallery = _gallery(sequelize, DataTypes);
  var guest_lists = _guest_lists(sequelize, DataTypes);
  var invitations = _invitations(sequelize, DataTypes);
  var love_stories = _love_stories(sequelize, DataTypes);
  var music = _music(sequelize, DataTypes);
  var users = _users(sequelize, DataTypes);
  var wishes = _wishes(sequelize, DataTypes);

  // ============================================
  // ASSOCIATIONS
  // ============================================

  // Event Schedules <-> Invitations
  event_schedules.belongsTo(invitations, { 
    as: "invitation", 
    foreignKey: "invitation_id"
  });
  invitations.hasMany(event_schedules, { 
    as: "event_schedules",  // IMPORTANT: Use this exact alias
    foreignKey: "invitation_id"
  });

  // Gallery <-> Invitations
  gallery.belongsTo(invitations, { 
    as: "invitation", 
    foreignKey: "invitation_id"
  });
  invitations.hasMany(gallery, { 
    as: "gallery",  // IMPORTANT: Use this exact alias (singular for consistency)
    foreignKey: "invitation_id"
  });

  // Guest Lists <-> Invitations
  guest_lists.belongsTo(invitations, { 
    as: "invitation", 
    foreignKey: "invitation_id"
  });
  invitations.hasMany(guest_lists, { 
    as: "guest_lists",  // IMPORTANT: Use this exact alias
    foreignKey: "invitation_id"
  });

  // Love Stories <-> Invitations
  love_stories.belongsTo(invitations, { 
    as: "invitation", 
    foreignKey: "invitation_id"
  });
  invitations.hasMany(love_stories, { 
    as: "love_stories",  // IMPORTANT: Use this exact alias
    foreignKey: "invitation_id"
  });

  // Wishes <-> Invitations
  wishes.belongsTo(invitations, { 
    as: "invitation", 
    foreignKey: "invitation_id"
  });
  invitations.hasMany(wishes, { 
    as: "wishes",  // IMPORTANT: Use this exact alias
    foreignKey: "invitation_id"
  });

  // Invitations <-> Music
  invitations.belongsTo(music, { 
    as: "music",  // IMPORTANT: Use this exact alias
    foreignKey: "music_id"
  });
  music.hasMany(invitations, { 
    as: "invitations", 
    foreignKey: "music_id"
  });

  // Invitations <-> Users
  invitations.belongsTo(users, { 
    as: "user", 
    foreignKey: "user_id"
  });
  users.hasMany(invitations, { 
    as: "invitations", 
    foreignKey: "user_id"
  });

  return {
    event_schedules,
    gallery,
    guest_lists,
    invitations,
    love_stories,
    music,
    users,
    wishes,
  };
}

module.exports = initModels;
module.exports.initModels = initModels;
module.exports.default = initModels;
