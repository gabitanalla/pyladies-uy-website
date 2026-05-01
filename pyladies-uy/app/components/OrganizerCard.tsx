import React from "react";
import useTheme from "../hooks/useTheme";

type OrganizerCardProps = {
  name: string;
  title: string;
  url: string;
  linkedinUrl?: string;
};

const OrganizerCard: React.FC<OrganizerCardProps> = ({
  name,
  title,
  url,
  linkedinUrl,
}) => {
  const theme = useTheme();
  return (
    <div
      className="flex flex-col items-center"
      style={{
        height: "364px",
        width: "280px",
        backgroundColor: theme.colors.lightSkyblue,
      }}
    >
      <img
        src={url}
        alt={name}
        style={{ width: "100%", height: "222px", objectFit: "cover" }}
      />
      <p
        style={{
          fontWeight: "bold",
          fontSize: "22px",
          margin: "8px 0",
          color: theme.colors.darkBlue,
        }}
      >
        {name}
      </p>
      <p
        style={{
          fontSize: "16px",
          margin: "0 0 8px 0",
          color: theme.colors.darkBlue,
        }}
      >
        {title}
      </p>
      {linkedinUrl && (
        <a href={linkedinUrl} target="_blank" rel="noopener noreferrer">
          <img
            alt="LinkedIn"
            src="./linkedin.png"
            style={{ width: "47px", height: "47px" }}
          />
        </a>
      )}
    </div>
  );
};

export default OrganizerCard;
