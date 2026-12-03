
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// ZOD VALIDATION
const studentSchema = z.object({
  name: z.string().min(1, "Name is required"),

  email: z.string().email("Enter a valid email"),

  age: z.coerce.number().min(1, "Enter a valid age"),

  password: z.string().min(8, "Password must be at least 8 characters"),
});

function FormComponent() {

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(studentSchema),
  });

  // FORM SUBMISSION
  const onSubmit = (data) => {
    console.log("Student Details:", data);
    alert("Registration Successful!");
  };

  return (
    <div>
      <h1>Student Registration Form</h1>

      <form onSubmit={handleSubmit(onSubmit)}>

        {/* NAME */}
        <label>Name</label>
        <input
          type="text"
          placeholder="Enter your name"
          {...register("name")}
        />
        <p>{errors.name?.message}</p>

        {/* EMAIL */}
        <label>Email</label>
        <input
          type="email"
          placeholder="Enter your email"
          {...register("email")}
        />
        <p>{errors.email?.message}</p>

        {/* AGE */}
        <label>Age</label>
        <input
          type="number"
          placeholder="Enter your age"
          {...register("age")}
        />
        <p>{errors.age?.message}</p>

        {/* PASSWORD */}
        <label>Password</label>
        <input
          type="password"
          placeholder="Enter your password"
          {...register("password")}
        />
        <p>{errors.password?.message}</p>

        <button type="submit">Register</button>

      </form>
    </div>
  );
}

export default FormComponent;
