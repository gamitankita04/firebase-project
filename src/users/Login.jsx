import React, { useState, useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { auth, provider, db } from "../../Firebase";
import {
  collection,
  addDoc,
  query,
  where,
  getDocs,
  deleteDoc,
  doc,
} from "firebase/firestore";
import { signInWithPopup } from "firebase/auth";
import { LoginContext } from "../../LoginContext";


// FIX: jsonwebtoken removed
import jwtEncode from "jwt-encode"; // 

function Login() {
  const navigate = useNavigate();
  const { flag, setFlag } = useContext(LoginContext);
  const [user, setUser] = useState({});

  // ---------------------
  // DELETE OLD TOKENS
  // ---------------------
  const findUserToken = async (uid) => {
    const q = query(collection(db, "user_token"), where("uid", "==", uid));
    const querySnapshot = await getDocs(q);

    if (querySnapshot.empty) return false;

    // delete old tokens
    for (const doc1 of querySnapshot.docs) {
      await deleteDoc(doc(db, "user_token", doc1.id));
    }
    return true;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser({
      ...user,
      [name]: value,
    });
  };

  // ---------------------
  // EMAIL + PASSWORD LOGIN
  // ---------------------
  const handleClick = async () => {
    try {
      const q = query(
        collection(db, "users"),
        where("email", "==", user.email),
        where("pwd", "==", user.pwd)
      );

      const querySnapshot = await getDocs(q);

      if (querySnapshot.empty) {
        alert("Invalid email or password");
        return;
      }

      querySnapshot.forEach(async (userDoc) => {
        await findUserToken(userDoc.id);

        // Create JWT using browser-safe library
        const secret = "tops";
        const jwt = jwtEncode(userDoc.data(), secret); // ✅ FIXED

        let tokenStore = await addDoc(collection(db, "user_token"), {
          uid: userDoc.id,
          token: jwt,
        });

        localStorage.setItem("firebaseUID", userDoc.id);
        localStorage.setItem("firebaseTOKEN", jwt);

        setFlag(1);
        navigate("/profile");
      });
    } catch (error) {
      console.error("Error logging in:", error);
    }
  };

  // ---------------------
  // GOOGLE LOGIN
  // ---------------------
  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      // check if email exists in Firestore
      const loggedDocRef = query(
        collection(db, "users"),
        where("email", "==", user.email)
      );
      const loggedUser = await getDocs(loggedDocRef);

      if (loggedUser.docs.length > 0) {
        alert("Already Logged In");

        loggedUser.forEach((doc1) => {
          localStorage.setItem("userId", doc1.id);
          localStorage.setItem("token", user.accessToken);
          setFlag(1);
          navigate("/profile");
        });
      } else {
        const userData = {
          uname: user.displayName,
          email: user.email,
          id: user.uid,
        };

        const userDoc = await addDoc(collection(db, "users"), userData);

        if (userDoc.id) {
          await addDoc(collection(db, "user_token"), {
            uid: userDoc.id,
            token: user.accessToken,
          });

          localStorage.setItem("userId", userData.id);
          localStorage.setItem("token", user.accessToken);
          navigate("/profile");
        }
      }

      alert(`Welcome ${user.displayName}!`);
    } catch (error) {
      console.error("Error logging in:", error);
      alert(error.message);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100 p-4">
      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-sm">
        <h2 className="text-2xl font-bold text-center mb-6 text-blue-600">
          Login
        </h2>

        <form className="space-y-5">
          {/* Email */}
          <div>
            <label className="block text-gray-700 mb-1">Email</label>
            <input
              type="email"
              name="email"
              className="w-full border border-gray-300 rounded-lg px-3 py-2"
              placeholder="Enter your email"
              onChange={handleChange}
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-gray-700 mb-1">Password</label>
            <input
              type="password" // FIXED
              name="pwd"
              className="w-full border border-gray-300 rounded-lg px-3 py-2"
              placeholder="Enter your password"
              onChange={handleChange}
              required
            />
          </div>

          {/* Button */}
          <button
            type="button"
            onClick={handleClick}
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
          >
            Login
          </button>

          <button
            type="button"
            onClick={handleGoogleLogin}
            className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-red-700 mt-3"
          >
            Login with Google
          </button>
        </form>

        <p className="text-gray-600 text-center mt-4">
          Don’t have an account?{" "}
          <NavLink to="/register" className="text-blue-600 hover:underline">
            Register
          </NavLink>
        </p>
      </div>
    </div>
  );
}

export default Login;
