import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { doc, getDoc, getDocs, query, where, collection } from 'firebase/firestore';
import { db } from '../../Firebase';

function Profile() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

 
  const authCheck = async () => {
    const uid = localStorage.getItem("firebaseUID");
    const token = localStorage.getItem("firebaseTOKEN");

    if (!uid || !token) {
      navigate("/login");
      return false;
    }

    const q = query(
      collection(db, "user_token"),
      where("uid", "==", uid),
      where("token", "==", token)
    );

    const querySnap = await getDocs(q);
    return querySnap.docs.length > 0;
  };

  
  const getUserData = async () => {
    const uid = localStorage.getItem("firebaseUID");
    if (!uid) return;

    const docRef = doc(db, "users", uid);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      setUser(docSnap.data());
    }
  };

  // ------------------------
  // ON LOAD
  // ------------------------
  useEffect(() => {
    (async () => {
      const valid = await authCheck();
      if (!valid) return navigate("/login");

      await getUserData();
      setLoading(false);
    })();
  }, []);

  // ------------------------
  // LOADING SCREEN
  // ------------------------
  if (loading || !user) {
    return (
      <div className="flex justify-center items-center h-screen text-xl font-semibold text-gray-600">
        Loading profile...
      </div>
    );
  }

  // ------------------------
  // UI
  // ------------------------
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 p-4">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md text-center">
        <img
          src={user.photo || "https://cdn-icons-png.flaticon.com/512/149/149071.png"}
          alt="Profile"
          className="w-28 h-28 mx-auto rounded-full border border-gray-300 shadow-sm mb-4"
        />

        <h2 className="text-2xl font-bold text-blue-600 mb-1">
          {user.uname || user.name || "User"}
        </h2>
        <p className="text-gray-700 text-sm">{user.email}</p>

        <hr className="my-5" />

        <div className="text-left space-y-2">
          <p><span className="font-semibold text-gray-700">User ID:</span> {user.id || "N/A"}</p>
        </div>

        <button
          onClick={() => navigate("/products")}
          className="mt-6 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
        >
          Manage Products
        </button>
      </div>
    </div>
  );
}

export default Profile;
