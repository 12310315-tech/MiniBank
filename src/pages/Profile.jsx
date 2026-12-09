import { useState } from "react";

import {
  UserRound,
  Mail,
  Phone,
  Pencil,
  CreditCard,
  CheckCircle,
  Save,
  X
} from "lucide-react";

import "../styles/Profile.css";

function Profile({ user, setUser }) {

  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState(user);
  const [success, setSuccess] = useState("");

  /* Edit Profile */

  const handleEdit = () => {
    setFormData({ ...user });
    setEditing(true);
    setSuccess("");
  };

  /* Handle Input Changes */

  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));

  };

  /* Save Changes */

  const handleSave = (e) => {

    e.preventDefault();

    if (!formData.name.trim()) {
      return;
    }

    setUser({
      ...formData,
      name: formData.name.trim()
    });

    setEditing(false);

    setSuccess("Profile updated successfully!");
  };

  /* Cancel Editing */

  const handleCancel = () => {
    setFormData({ ...user });
    setEditing(false);
    setSuccess("");
  };

  return (
    <div className="profile-page">

      {/* Page Header */}

      <div className="profile-header">

        <h1>My Profile</h1>

        <p>
          Manage your personal information and account details
        </p>

      </div>

      <div className="profile-container">

        {/* Profile Card */}

        <div className="profile-card">

          <div className="profile-avatar">
            <UserRound size={55} />
          </div>

          <h2>{user.name}</h2>

          <p className="profile-email">
            {user.email}
          </p>

          <span className="profile-status">

            <CheckCircle size={15} />

            Active Account

          </span>

          <div className="profile-divider"></div>

          {/* Account Details */}

          <div className="profile-account-details">

            <div className="profile-account-title">

              <CreditCard size={20} />

              <h3>Account Details</h3>

            </div>

            <div className="profile-detail">

              <p>Account Number</p>

              <strong>{user.accountNumber}</strong>

            </div>

            <div className="profile-detail">

              <p>Account Type</p>

              <strong>Personal Account</strong>

            </div>

            <div className="profile-detail">

              <p>Currency</p>

              <strong>USD - US Dollar</strong>

            </div>

          </div>

        </div>

        {/* Personal Information */}

        <form
          className="profile-form"
          onSubmit={handleSave}
        >

          <div className="profile-form-header">

            <h3>Personal Information</h3>

            {!editing && (

              <button
                type="button"
                className="profile-edit-icon"
                onClick={handleEdit}
                aria-label="Edit profile"
              >
                <Pencil size={19} />
              </button>

            )}

          </div>

          {/* Full Name */}

          <div className="profile-input-group">

            <label htmlFor="profile-name">
              Full Name
            </label>

            <div className="profile-input">

              <UserRound size={19} />

              <input
                id="profile-name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                disabled={!editing}
                required
              />

            </div>

          </div>

          {/* Email */}

          <div className="profile-input-group">

            <label htmlFor="profile-email">
              Email Address
            </label>

            <div className="profile-input">

              <Mail size={19} />

              <input
                id="profile-email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                disabled={!editing}
                required
              />

            </div>

          </div>

          {/* Phone Number */}

          <div className="profile-input-group">

            <label htmlFor="profile-phone">
              Phone Number
            </label>

            <div className="profile-input">

              <Phone size={19} />

              <input
                id="profile-phone"
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                disabled={!editing}
                required
              />

            </div>

          </div>

          {/* Success Message */}

          {success && (

            <div className="profile-success">

              <CheckCircle size={19} />

              {success}

            </div>

          )}

          {/* Buttons */}

          {editing ? (

            <div className="profile-buttons">

              <button
                type="submit"
                className="profile-save-button"
              >

                <Save size={18} />

                Save Changes

              </button>

              <button
                type="button"
                className="profile-cancel-button"
                onClick={handleCancel}
              >

                <X size={18} />

                Cancel

              </button>

            </div>

          ) : (

            <button
              type="button"
              className="profile-save-button"
              onClick={handleEdit}
            >

              <Pencil size={18} />

              Edit Profile

            </button>

          )}

        </form>

      </div>

    </div>
  );
}

export default Profile;