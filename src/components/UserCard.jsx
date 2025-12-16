const UserCard = ({ user }) => {
  if (!user) return null; // prevent empty render

  return (
    
      <div className="card shadow-sm h-100">
        <div className="card-body">
          <h5 className="card-title text-center mb-3">
            User Information
          </h5>

          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>

          <div className="text-center">
            <button className="btn btn-outline-primary btn-sm">
              Contact
            </button>
          </div>
        </div>
    </div>
  );
};

export default UserCard;
