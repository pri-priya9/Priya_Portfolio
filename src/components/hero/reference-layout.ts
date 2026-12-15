/** Ten visible positions from the supplied reference; related skills share a gently changing badge. */
export const referenceSlots = [
  { id: "react", skills: ["react", "node"], x: 21, y: 13, turn: -10, width: 137, tone: "sky" },
  { id: "next", skills: ["next", "web"], x: 44, y: 6, turn: -3, width: 135, tone: "purple" },
  { id: "javascript", skills: ["javascript", "typescript"], x: 75, y: 17, turn: 7, width: 145, tone: "butter" },
  { id: "python", skills: ["python", "fastapi"], x: 87, y: 33, turn: 8, width: 138, tone: "lavender" },
  { id: "design", skills: ["design", "thinking"], x: 12, y: 35, turn: -7, width: 136, tone: "pink" },
  { id: "video", skills: ["video", "animation", "digital"], x: 12, y: 54, turn: -6, width: 143, tone: "mint" },
  { id: "entrepreneurship", skills: ["entrepreneurship", "innovation"], x: 84, y: 50, turn: 4, width: 178, tone: "cream" },
  { id: "editraa", skills: ["editraa"], x: 19, y: 74, turn: -9, width: 130, tone: "pearl" },
  { id: "fixo", skills: ["fixo"], x: 91, y: 69, turn: 8, width: 106, tone: "orchid" },
  { id: "management", skills: ["management", "solving"], x: 85, y: 86, turn: 5, width: 171, tone: "cream" },
] as const;
