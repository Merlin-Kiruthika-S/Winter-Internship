import {navigate } from "react-router-dom";
function ProductRoute() {
    const isAuthenticated = false; // Replace with actual authentication logic
    const navigate = useNavigate();

    if (!isAuthenticated) {
        return <Navigate to="/login" replace/>
    }

   return children;
}
export default ProductRoute;