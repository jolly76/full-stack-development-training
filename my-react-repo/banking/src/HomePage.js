import React from "react";

function HomePage() {
  return (
    <div
      className="flex items-center justify-center min-h-screen bg-cover bg-center relative"
      style={{
        backgroundImage:
          "url('https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.freepik.com%2Ffree-photos-vectors%2Fbanking-background&psig=AOvVaw3GsjdhUsen5UHfpWoxuVcf&ust=1754990766254000&source=images&cd=vfe&opi=89978449&ved=0CBIQjRxqFwoTCJiYyZu4go8DFQAAAAAdAAAAABAK')",
      }}
    >
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-100/70 to-blue-300/70"></div>

      {/* Content */}
      <h2 className="text-4xl font-bold text-blue-900 drop-shadow-lg relative z-10">
        My Banking App
      </h2>
    </div>
  );
}

export default HomePage;