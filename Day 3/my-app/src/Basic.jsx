
import { useState } from 'react';

function Basic() {

    // Creating three states
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [age, setAge] = useState("");

    // Form submission function
    function handleSubmit(e) {
        e.preventDefault();

        alert("Form Submitted Successfully!");
    }

    return (
        <>
            <h1>Student Registration Form</h1>

            <form onSubmit={handleSubmit}>

                <label>Name:</label>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                />

                <br /><br />

                <label>Email:</label>
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                />

                <br /><br />

                <label>Age:</label>
                <input
                    type="number"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    placeholder="Enter your age"
                />

                <br /><br />

                <button type="submit">Submit</button>

            </form>

            <hr />

            <h2>Student Details</h2>

            <p>Name: {name}</p>
            <p>Email: {email}</p>
            <p>Age: {age}</p>

        </>
    );
}

export default Basic;
