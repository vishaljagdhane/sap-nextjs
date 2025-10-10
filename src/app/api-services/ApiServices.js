import axios from "axios";

// Always use NEXT_PUBLIC_ prefix so it's available in browser
const baseurl = process.env.NEXT_PUBLIC_API_BASE_URL;
console.log("baseurl",baseurl);

function ApiServices() {
//   // ✅ GET Example: Get User Data
//   const userDataGetting = async () => {
//     try {
//       const response = await axios.get(`${baseurl}/userData`);
//       return response.data;
//     } catch (error) {
//       console.error("Error fetching user data:", error);
//       throw error;
//     }
//   };

//   // ✅ POST Example: Register New User
//   const UserRegisterPostApi = async (postRegister) => {
//     try {
//       const response = await axios.post(
//         `${baseurl}/userRegistration`,
//         postRegister
//       );
//       return response.data;
//     } catch (error) {
//       console.error("Error during user registration:", error);
//       throw error;
//     }
//   };

//   // ✅ POST Example: Login User
//   const UserLoginApi = async ({ username, password }) => {
//     try {
//       const response = await axios.post(`${baseurl}/LoginUser`, {
//         username,
//         password,
//       });
//       return response.data;
//     } catch (error) {
//       console.error("Error during user login:", error);
//       throw error;
//     }
//   };
// This post create Database API
const createDatabaseApi = async (dbName) => {
  try {
    const response = await axios.post(`${baseurl}create-database/${dbName}`);  
    return response.data;
    } catch (error) {
    console.error("Error creating database:", error);
    throw error;
    }
    };
  return { createDatabaseApi};
}

export default ApiServices;
