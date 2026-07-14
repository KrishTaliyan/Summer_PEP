function Signin() {
  return (
    <div className="flex justify-center items-center py-20">
      <div className="w-96 shadow-lg rounded-lg p-8">
        <h1 className="text-3xl font-bold text-center mb-6">
          Sign Up
        </h1>

        <input
          type="text"
          placeholder="Full Name"
          className="w-full border rounded p-2 mb-4"
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full border rounded p-2 mb-4"
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border rounded p-2 mb-4"
        />

        <button className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700">
          Sign Up
        </button>
      </div>
    </div>
  );
}

export default Signin;