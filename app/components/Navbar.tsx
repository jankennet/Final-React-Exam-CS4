export default function Navbar() {
    return (
    <div className="w-full h-20 mx-auto">
      <div className="bg-red-300 w-full h-20 mt-2 flex items-center justify-between mx-auto rounded-4xl">
        {/* Title in Navbar */}
        <div className="flex items-center">
          <h1 className="pl-10 text-5xl">Product Management App</h1>
        </div>
        {/* Buttons on right side */}
        <div className="flex flex-row justify-end items-center ">
          <button className="pr-10">Product Listings</button>
          <button className="pr-10">Cart</button>
          <button className="pr-10">Add a Product</button>
        </div>
      </div>
    </div>
    );
}