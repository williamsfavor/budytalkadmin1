

export default function ProfileGeninfo(){


    return(
        <div className="w-[50%] pt-0">
        <h3 className="text-2xl font-semibold text-primary2 mb-4">
          General Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pr-4">
          {[
            { label: "Education", value: "Stanford University" },
            { label: "Location", value: "Uganda, Kampala" },
            { label: "Department", value: "Product Design" },
            { label: "Work History", value: "Google, Facebook" },
            { label: "Organization", value: "Simmimple Web LLC" },
            { label: "Birthday", value: "20 July 1986" },
            { label: "Email", value: "adela@gmail.com" },
            { label: "Phone number", value: "07999934333" },
            { label: "Total Posts", value: "300,000" },
            { label: "Total Likes", value: "100,000" },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white shadow-[var(--shadow-lg-up)] px-6 py-6 rounded-lg"
            >
              <p className="text-gray-400 text-sm">{item.label}</p>
              <p className=" text-primary2">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    );
}