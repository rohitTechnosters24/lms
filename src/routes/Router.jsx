import React, { lazy } from "react";
import { Routes, Route, Navigate, BrowserRouter, HashRouter} from "react-router-dom";
import ProtectedRoute from "@/routes/ProtectedRoute";
import PublicRoute from "@/routes/PublicRoute";
import KycProtectedRoute from "@/routes/KycProtectedRoute";
import KycRoute from "@/routes/KycRoute";
import Main from "@/layout/Main";
import Login from "@/pages/Login";
import Customer from "@/pages/Customer";
import BannerManagement from "@/pages/Banner";
import RolePermissions from "@/pages/RolePermissions";
import Commission from "@/pages/Commision";
import Coupen from "@/pages/Coupen";
import UserCoupen from "@/pages/UserCoupen";
import Inquiry from "@/pages/Inquiry";
import Wallet from "@/pages/Wallet";
import Recharge from "@/pages/reacharge";
import PaymentPin from "@/pages/PaymentPin";
import Demat from "@/pages/Demat";
import SIP from "@/pages/SIP";
import Kyc from "@/pages/Kyc";
import KycStatus from "@/pages/KycStatus";
import UserProfile from "@/pages/UserProfile";
import AddAccount from "@/pages/AddAccount";
import CrToDrRequest from "@/pages/CrToDrRequest";
import Settlement from "@/pages/Settlement";
import SuperAdminCrToDrRequest from "@/pages/SuperAdminCrToDrRequest";
import SettlementAdmin from "@/pages/SettlementsuperAdmin";
import SetuCollectTest from "@/pages/SetuCollectTest";
import KycRequest from "@/pages/kycRequest";
import Tax from "@/pages/Tax";
import Loan from "@/pages/Loan";
import Insurance from "@/pages/Insurance";
import MainKyc from "@/layout/MainKyc";
import User from "@/pages/User";
import Spinner from "@/pages/Spinner";
import SpinWheelOperatorConfig from "@/pages/SpinWheelOperatorConfig";
// Import Boss pages
import BossSettings from "@/pages/Boss/Settings";
import BossProfile from "@/pages/Boss/Profile";
import Subjects from "@/pages/Boss/Subjects";
import SubjectDetail from "@/pages/Boss/SubjectDetail";

const Home = lazy(() => import("../pages/Home"));

const Router = () => {
    return (
        <HashRouter>
            <Routes>
             
                <Route element={<ProtectedRoute />}>
                    {/* <Route element={<MainKyc />}>

                        {/* Routes that don't require KYC verification */}
                        {/* <Route path="/dashboard" element={<Home />} /> */}
                        <Route path="/user-profile" element={<UserProfile/>} />
                        {/* <Route path="/user" element={<User/>} /> */}
                        {/* <Route path="/tax" element={<Tax/>} />
                        <Route path="/loan" element={<Loan/>} />
                        <Route path="/insurance" element={<Insurance/>} /> */}
                    {/* </Route> */}
                    
                    <Route element={<KycProtectedRoute />}>
                        {/* Routes that require KYC verification */}
                         <Route element={<Main />}>
                        <Route path="/dashboard" element={<Home />} />
                        <Route path="/settings" element={<BossSettings/>} />
                        <Route path="/profile" element={<BossProfile/>} />
                        <Route path="/boss/subjects" element={<Subjects/>} />
                        <Route path="/boss/subjects/:id" element={<SubjectDetail/>} />
                        </Route>
                    </Route>
                </Route>
                <Route element={<PublicRoute />}>
                    <Route path="/login" element={<Login />} />
                </Route>

                {/* KYC routes - accessible to all authenticated users */}
                <Route element={<ProtectedRoute />}>
                    <Route element={<KycRoute />}>
                    <Route element={<MainKyc />}>
                        <Route path="/Kyc" element={<Kyc/>} />
                        <Route path="/kyc-status" element={<KycStatus/>} />
                    </Route>
                    </Route>
                </Route>

                {/* Default Route */}
                <Route path="*" element={<Navigate to="/dashboard" />} />
            </Routes>
        </HashRouter>
    );
};

export default Router;
