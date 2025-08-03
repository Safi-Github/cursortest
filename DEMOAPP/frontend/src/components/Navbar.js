import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "primereact/button";
import { Menubar } from "primereact/menubar";
import { Sidebar } from "primereact/sidebar";
import { AuthContext } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [sidebarVisible, setSidebarVisible] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const desktopItems = user
    ? [
        {
          label: "Dashboard",
          icon: "pi pi-home",
          command: () => navigate("/"),
        },
        {
          label: "Students",
          icon: "pi pi-users",
          command: () => navigate("/students"),
        },
        {
          label: "QR Scanner",
          icon: "pi pi-qrcode",
          command: () => navigate("/scanner"),
        },
        {
          label: user.username,
          icon: "pi pi-user",
          items: [
            {
              label: "Profile",
              icon: "pi pi-user-edit",
              command: () => console.log("Profile clicked"),
            },
            {
              separator: true,
            },
            {
              label: "Logout",
              icon: "pi pi-sign-out",
              command: handleLogout,
            },
          ],
        },
      ]
    : [];

  const mobileItems = user
    ? [
        {
          label: "Dashboard",
          icon: "pi pi-home",
          command: () => {
            navigate("/");
            setSidebarVisible(false);
          },
        },
        {
          label: "Students",
          icon: "pi pi-users",
          command: () => {
            navigate("/students");
            setSidebarVisible(false);
          },
        },
        {
          label: "QR Scanner",
          icon: "pi pi-qrcode",
          command: () => {
            navigate("/scanner");
            setSidebarVisible(false);
          },
        },
        {
          separator: true,
        },
        {
          label: "Profile",
          icon: "pi pi-user-edit",
          command: () => {
            console.log("Profile clicked");
            setSidebarVisible(false);
          },
        },
        {
          label: "Logout",
          icon: "pi pi-sign-out",
          command: () => {
            handleLogout();
            setSidebarVisible(false);
          },
        },
      ]
    : [];

  const start = (
    <Link to="/" style={{ textDecoration: "none", color: "inherit" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <i className="pi pi-id-card" style={{ fontSize: "1.5rem" }}></i>
        <span style={{ fontWeight: "bold", fontSize: "1.2rem" }}>
          Student Info Card
        </span>
      </div>
    </Link>
  );

  const end = user ? (
    <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
      <span style={{ color: "rgba(255, 255, 255, 0.9)", fontSize: "0.9rem" }}>
        Welcome, {user.username}
      </span>
    </div>
  ) : null;

  return (
    <>
      {/* Desktop Navigation */}
      <div className="desktop-nav">
        <Menubar
          model={desktopItems}
          start={start}
          end={end}
          className="custom-navbar"
        />
      </div>

      {/* Mobile Navigation */}
      <div className="mobile-nav">
        <div className="mobile-nav-header">
          {start}
          <Button
            icon="pi pi-bars"
            className="p-button-text p-button-sm"
            onClick={() => setSidebarVisible(true)}
            style={{ color: "white" }}
          />
        </div>
      </div>

      {/* Mobile Sidebar */}
      <Sidebar
        visible={sidebarVisible}
        position="right"
        onHide={() => setSidebarVisible(false)}
        className="mobile-sidebar"
      >
        <div style={{ padding: "1rem" }}>
          <h3
            style={{
              marginBottom: "2rem",
              color: "#333",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <i className="pi pi-user" style={{ color: "#667eea" }}></i>
            {user?.username}
          </h3>
          <div
            style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}
          >
            {mobileItems.map((item, index) =>
              item.separator ? (
                <hr
                  key={index}
                  style={{
                    margin: "1rem 0",
                    border: "none",
                    borderTop: "1px solid #e0e0e0",
                  }}
                />
              ) : (
                <Button
                  key={index}
                  label={item.label}
                  icon={item.icon}
                  className="p-button-text p-button-lg"
                  onClick={item.command}
                  style={{
                    justifyContent: "flex-start",
                    textAlign: "left",
                    padding: "1rem",
                    borderRadius: "8px",
                    color: "#333",
                    fontWeight: "500",
                  }}
                />
              )
            )}
          </div>
        </div>
      </Sidebar>
    </>
  );
};

export default Navbar;
