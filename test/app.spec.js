const { updateProfile,makeDb, makeEmailService} = require("../js/app"); // or: import { sum } from "./sum.js";

describe("running tests", ()=>{
  test("updates name", async () => {
    const db = makeDb();
    const emailService = makeEmailService();

    const result = await updateProfile("1", { name: "  Hany  " }, db, emailService);

    expect(result.user.name).toBe("Hany");
  });

  test("prevents duplicate email", async () => {
    const db = makeDb();
    const emailService = makeEmailService();

    await expect(
      updateProfile("1", { email: "other@example.com" }, db, emailService)
    ).rejects.toThrow("email_taken");
  });

  test("sends validation email when email changes", async () => {
    const db = makeDb();
    const emailService = makeEmailService();

    await updateProfile("1", { email: "new@example.com" }, db, emailService);

    expect(emailService.sent).toContain("new@example.com");
  });

  test("updates phone", async () => {
    const db = makeDb();
    const emailService = makeEmailService();

    const result = await updateProfile("1", { phone: "012345678" }, db, emailService);

    expect(result.user.phone).toBe("012345678");
  });

});
