// Start coding here
import frown from "../assets/frown.svg";
import warning from "../assets/warning.svg";
import info from "../assets/info.svg";
import success from "../assets/success.svg";

function Alert({ variant = "error" }) {
    const baseStyle = {
        width: "650px",
        height: "76px",
        borderRadius: "10px",
        paddingLeft: "12px",
        fontSize: "20px",
        fontWeight: "700",
        color: "#444444",
        display: "flex",
        alignItems: "center",
        gap: "12px",
    };

    const variantStyles = {
        error: {
            backgroundColor: "#F9C8C8",
        },
        warning: {
            backgroundColor: "#F9D9C8",
        },
        info: {
            backgroundColor: "#F9EBC8",
        },
        success: {
            backgroundColor: "#CEF7CD",
        },
    };

    const alertStyle = {
        ...baseStyle,
        ...variantStyles[variant],
    };

    const getIcon = () => {
        switch(variant) {
            case "error":
                return <img src={frown} alt="error" />; 
            case "warning":
                return <img src={warning} alt="warning" />;
            case "info":
                return <img src={info} alt="info" />;
            case "success":
                return <img src={success} alt="success" />;
            default:
                return <img src={frown} alt="error" />;
        }
    };

    const getMessage = () => {
        switch(variant) {
            case "error":
                return "This is error alert box";
            case "warning":
                return "This is warning alert box";
            case "info":
                return "This is info alert box";
            case "success":
                return "This is success alert box";
            default:
                return "This is error alert box";
        }
    };

    return (
        <div style={alertStyle}>
            {getIcon()}
            <span>{getMessage()}</span>
        </div>
    );
}

export default Alert;
