type ArtworkKind = "portrait" | "corset" | "pattern" | "dress";

export default function FashionArtwork({ kind }: { kind: ArtworkKind }) {
  return (
    <svg
      aria-hidden="true"
      className="fashion-artwork"
      viewBox="0 0 600 760"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {kind === "portrait" && (
        <>
          <path fill="#E8B9AA" d="M0 0h600v760H0z" />
          <circle cx="330" cy="320" r="220" fill="#F4DED4" />
          <path d="M55 0h76v760H55z" fill="#C8102E" />
          <path d="M80 0h18v760H80z" fill="#9E0B22" />
          <path
            d="M359 110c-74 0-115 53-112 132 2 50 22 88 47 108l128-11c29-31 45-70 44-119-2-70-39-110-107-110Z"
            fill="#211719"
          />
          <ellipse cx="359" cy="215" rx="66" ry="81" fill="#75483C" />
          <path
            d="M297 196c17-58 110-83 149-23-8-64-52-93-103-85-45 8-76 42-74 95l28 13Z"
            fill="#211719"
          />
          <path d="M337 281h48v67h-48z" fill="#75483C" />
          <path
            d="m337 329-76 35-91 286h375l-76-286-77-35-27 53-28-53Z"
            fill="#9E0B22"
          />
          <path d="m337 329-27 53 45 63 30-88-20-28-28 53Z" fill="#C8102E" />
          <path d="m385 329 27 35 91 286h-91l-52-205 25-116Z" fill="#7D0A1D" />
          <path d="M310 382c-22 70-41 157-51 268" stroke="#F4C8BB" strokeWidth="8" />
          <path d="M362 449c22 60 39 130 50 201" stroke="#C8102E" strokeWidth="7" />
          <path
            d="m261 364-63 7-44 133 36 14 65-103 6-51Zm151 0 64 7 44 133-36 14-65-103-7-51Z"
            fill="#75483C"
          />
          <path d="M448 114v64m-32-32h64" stroke="#C8102E" strokeWidth="3" />
          <circle cx="455" cy="620" r="8" fill="#F4DED4" />
        </>
      )}
      {kind === "corset" && (
        <>
          <path fill="#F3E2D9" d="M0 0h600v760H0z" />
          <path d="M72 105h456v550H72z" stroke="#D7B5A9" strokeWidth="2" />
          <path d="M112 145h376v470H112z" stroke="#D7B5A9" strokeDasharray="5 8" />
          <path
            d="M214 204c-28 14-49 57-43 113 6 62 37 120 44 214 2 27 15 43 39 46 28 3 48-18 46-47-5-82-9-143-3-201 5-49-2-93-24-119-20-23-42-21-59-6Z"
            fill="#C8102E"
          />
          <path
            d="M386 204c28 14 49 57 43 113-6 62-37 120-44 214-2 27-15 43-39 46-28 3-48-18-46-47 5-82 9-143 3-201-5-49 2-93 24-119 20-23 42-21 59-6Z"
            fill="#9E0B22"
          />
          <path d="M253 221c22 60 20 112 18 174-2 50 6 111 12 170m64-344c-22 60-20 112-18 174 2 50-6 111-12 170" stroke="#F7D8CF" strokeWidth="4" />
          <path d="M214 292c48 17 124 17 172 0m-164 63c42 17 114 17 156 0m-145 66c38 14 96 14 134 0m-124 64c34 12 80 12 114 0" stroke="#F4C8BB" strokeWidth="3" />
          <path d="M300 226v375" stroke="#F3E2D9" strokeWidth="2" strokeDasharray="7 9" />
          <path d="M131 182h46m246 0h46M131 580h46m246 0h46" stroke="#C8102E" strokeWidth="3" />
          <circle cx="300" cy="404" r="7" fill="#F3E2D9" />
        </>
      )}
      {kind === "pattern" && (
        <>
          <path fill="#E4C9B7" d="M0 0h600v760H0z" />
          <path d="M0 580 600 150v610H0V580Z" fill="#F2E5D8" />
          <path d="M92 98h414v572H92z" stroke="#9E0B22" strokeWidth="2" />
          <path d="M144 145h312v472H144z" stroke="#9E0B22" strokeDasharray="7 9" />
          <path d="m185 203 89-39 78 39 63 94-48 54-22 224H208l-21-224-48-54 46-94Z" fill="#F4DED4" stroke="#C8102E" strokeWidth="4" />
          <path d="m274 164 25 387m53-387-53 387m-112-254 111 31 111-31m-204 97 93 23 93-23" stroke="#9E0B22" strokeWidth="3" strokeDasharray="9 7" />
          <path d="M144 145h35m277 0h-35M144 617h35m277 0h-35" stroke="#C8102E" strokeWidth="4" />
          <path d="M442 104v42m-21-21h42M137 650v34m-17-17h34" stroke="#C8102E" strokeWidth="3" />
          <circle cx="299" cy="323" r="6" fill="#C8102E" />
          <circle cx="299" cy="420" r="6" fill="#C8102E" />
        </>
      )}
      {kind === "dress" && (
        <>
          <path fill="#D9B3A7" d="M0 0h600v760H0z" />
          <path d="M0 0h600v760H0z" fill="#3A0A12" opacity=".12" />
          <circle cx="300" cy="315" r="230" fill="#EDCFC5" />
          <path d="M270 124h60v91h-60z" fill="#75483C" />
          <path
            d="M270 194c-48 17-78 48-84 93-7 54 13 111 31 181 18 66 29 120 36 173h94c7-53 18-107 36-173 18-70 38-127 31-181-6-45-36-76-84-93l-30 47-30-47Z"
            fill="#C8102E"
          />
          <path d="m270 194-45 24-51 119 42 21 51-83 3-81Zm60 0 45 24 51 119-42 21-51-83-3-81Z" fill="#75483C" />
          <path d="M270 194c13 28 21 49 30 47 9 2 17-19 30-47m-42 48c-15 85-24 188-26 399m38-399c15 85 24 188 26 399" stroke="#F4C8BB" strokeWidth="6" />
          <path d="M247 469c36 17 70 17 106 0m-97 69c30 14 58 14 88 0m-79 67c22 11 48 11 70 0" stroke="#9E0B22" strokeWidth="5" />
          <path d="M113 126v64m-32-32h64M477 570v50m-25-25h50" stroke="#F4DED4" strokeWidth="3" />
        </>
      )}
    </svg>
  );
}
