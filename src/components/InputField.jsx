function InputField({
    label,
    name,
    type = "text",
    value,
    onChange
}) {
    return (
        <div className="mb-3">

            <label
                htmlFor={name}
                className="block text-sm font-medium mb-1"
            >
                {label}
            </label>

            <input
                id={name}
                type={type}
                name={name}
                value={value}
                onChange={onChange}
                placeholder={`Enter ${label.toLowerCase()}`}
                className="w-full border border-gray-300
                           rounded-lg p-2 outline-none
                           focus:border-indigo-600"
            />

        </div>
    );
}

export default InputField;