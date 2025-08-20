import { Eye, Search } from "lucide-react";
import { Component, type HTMLInputTypeAttribute, type ReactNode } from "react";

//props interface
interface inputProps {
  inputType?: string | HTMLInputTypeAttribute;
  title?: string;
  placeholder?: string | HTMLInputTypeAttribute;
  iconPosition?: "left" | "right"; // Prop to control icon position
  customStyle?: string; // Prop for custom styling
  parentStyle?: boolean;
  value?: string; // Optional state value passed to the input
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void; // Optional onChange event
}

// component definition
class CustomInput extends Component<inputProps> {
  constructor(props: inputProps) {
    super(props);
  }

  render(): ReactNode {
    return (
      <div className={`w-full space-y-2 h-auto ${!this.props.parentStyle ? 'flex flex-col' : 'flex items-center'} `}>
        <h2 className="text-sm text-primary">{this.props.title ?? null}</h2>
        {(() => {
          //switch between different input types, more types can be added here in the switch statement
          switch (this.props.inputType) {
            case "text":
              return (
                <input
                  className="inset-0 w-full active:border-primary focus:border-transparent outline-0 hover:border-primary border-gray-300 px-3 py-3 rounded-[12px] text-sm border text-gray-500"
                  type={this.props.inputType ?? "inputType"}
                  placeholder={this.props.placeholder ?? "placeholder"}
                  value={this.props.value ?? ""}
                  onChange={this.props.onChange}
                />
              );

            case "password":
              return (
                <div className="flex items-center pr-2.5 active:border-primary focus:border-transparent outline-0 hover:border-primary border-gray-300 rounded-[12px] text-sm border text-gray-500">
                  <input
                    className="inset-0 px-3 py-3 outline-0 w-full h-full"
                    type={this.props.inputType ?? "inputType"}
                    placeholder={this.props.placeholder ?? "placeholder"}
                    value={this.props.value ?? ""}
                    onChange={this.props.onChange}
                  />
                  <span className="cursor-pointer">
                    <Eye />
                  </span>
                </div>
              );

            case "search":
              return (
                <div
                  className={`flex h-full items-center ${
                    this.props.iconPosition === "left" ? "flex-row" : "flex-row-reverse"
                  } pr-2.5 active:border-primary  focus:border-transparent outline-0 hover:border-primary  rounded-[12px] text-sm border text-gray-500 ${this.props.customStyle ?? ""}`}
                >
                  <span className="cursor-pointer px-2">
                    <Search className="stroke-gray-300" />
                  </span>
                  <input
                    className="inset-0 px-3 py-3 outline-0 w-full h-full"
                    type="search"
                    placeholder={this.props.placeholder ?? "Search..."}
                    value={this.props.value ?? ""}
                    onChange={this.props.onChange}
                  />
                </div>
              );
          }
        })()}
      </div>
    );
  }
}

export default CustomInput;
