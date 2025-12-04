
import { UserProps } from "@/interfaces";

const UserCard: React.FC<UserProps> = ({ id, name, username, email, address, phone, website, company }) => {
  return (
    <div className="max-w-xl mx-auto my-6 p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
      <div className="flex items-center gap-4 mb-4 pb-4 border-b-2 border-gray-100">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-white text-2xl font-bold">
          {name.charAt(0).toUpperCase()}
        </div>
        <div className="flex-1">
          <h2 className="text-2xl font-semibold text-gray-800">{name}</h2>
          <p className="text-purple-600 font-medium">@{username}</p>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center gap-3 text-gray-600">
          <span className="text-xl"></span>
          <span className="text-sm">{email}</span>
        </div>

        <div className="flex items-center gap-3 text-gray-600">
          <span className="text-xl"></span>
          <span className="text-sm">{phone}</span>
        </div>

        <div className="flex items-center gap-3 text-gray-600">
          <span className="text-xl"></span>
          <span className="text-sm">{website}</span>
        </div>

        <div className="flex items-center gap-3 text-gray-600">
          <span className="text-xl"></span>
          <span className="text-sm">
            {address.city}, {address.street}, {address.suite}
          </span>
        </div>

        <div className="flex items-center gap-3 text-gray-600">
          <span className="text-xl"></span>
          <span className="text-sm">{company.name}</span>
        </div>

        <div className="mt-4 pt-4 border-t border-gray-100">
          <p className="text-sm text-gray-500 italic text-center">
            "{company.catchPhrase}"
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between text-sm text-gray-500">
        <span>User ID: {id}</span>
        <span className="text-xs bg-purple-100 text-purple-700 px-3 py-1 rounded-full">
          {company.bs}
        </span>
      </div>
    </div>
  );
};

export default UserCard;