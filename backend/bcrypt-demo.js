
import bcrypt from "bcrypt";

const password = "hello@123";

async function passwordDemo() {

    // 1. Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    console.log("Original password : " , password);
    console.log("Hashed password : " , hashedPassword);

    // 2. Compare the password
    const isMatch = await bcrypt.compare(
        password, hashedPassword
    );

    console.log("Matched password : " , isMatch);

    // 3. Compare the wrong password
    const isWrongMatch = await bcrypt.compare(
        "ThisisWrong_password", hashedPassword
    );

    console.log("Wrong matched password : " , isWrongMatch);
}

passwordDemo();
