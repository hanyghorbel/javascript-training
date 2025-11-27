async function updateProfile(userId, {name, email,address,phone}, db, emailService) {
  const user = await getUser(userId,db);

  // update name
  if (name) {
    user.name = name.trim();
  }

  // update email (very messy logic)
  await updateEmail(email, user, db,emailService);

  // update address
  if (address) {
    updateAddress(address, user);
  }


  if (phone) {
    updatePhone(phone, user);
  }

  user.lastUpdated = new Date();

  await db.saveUser(user);

  return {
    ok: true,
    user
  };
}
async function getUser(userId, db){
  try{
    const user = await db.getUser(userId);
    if (!user) {
      throw new Error("user_not_found");
    }
    return user;
  }catch (err){
    throw err;
  }
}
async function updateEmail(email, user, db,emailService){
  if (!email) return;

    const exists = await db.findUserByEmail(email);

    if (exists && exists.id !== user.id) {
      throw new Error("email_taken");
    }

    user.email = email.toLowerCase();

    // send confirmation email (async but not awaited)
     emailService.sendValidation(user.email)
      .then()
      .catch(() => console.log("email failed"));
}
function updateAddress(address,user){
    Object.assign(user.address,address);
}
function updatePhone(phone, user){
  if (phone.length < 8) {
    throw new Error("invalid_phone");
  }
  user.phone = phone;
}
function makeDb() {
  const users = {
    "1": { id: "1", name: "John", email: "john@example.com" },
    "2": { id: "2", name: "Other", email: "other@example.com" },
  };

  return {
    getUser: async (id) => users[id],
    saveUser: async (u) => users[u.id] = u,
    findUserByEmail: async (email) => Object.values(users).find(u => u.email === email),
  };
}

function makeEmailService() {
  return {
    sent: [],
    sendValidation: async function (email) {
      this.sent.push(email);
    }
  };
}


module.exports = {updateProfile, makeDb, makeEmailService}

