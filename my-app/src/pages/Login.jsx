function Login() {
  return (
    <div className="flex justify-center items-center py-20">
      <div className="w-96 shadow-lg rounded-lg p-8">
        <h1 className="text-3xl font-bold text-center mb-6">
          Login
        </h1>

        <input
          type="text"
          placeholder="Username"
          className="w-full border rounded p-2 mb-4"
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border rounded p-2 mb-4"
        />

        <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
          Login
        </button>
      </div>
    </div>
  );
}

export default Login;