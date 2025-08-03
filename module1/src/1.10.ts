{
  // union types

  type FontEndDev = "fontEndDev" | "JuniorDev";
  type FullstackDev = "fullstackDev" | "expertDev" | "fontEndDev";

  type Developer = FontEndDev | FullstackDev;

  const newDeveloper: FontEndDev = "JuniorDev";

  type User = {
    name: string;
    email?: string;
    gender: "male" | "female";
    bloodGroup: "O+" | "A+" | "AB+";
  };
}
{
  // Intersection Type---

  type FontEndDev = {
    skills: string[];
    designation1: "FontEnd Developer";
  };

  type BackEndDev = {
    skills: string[];
    designation2: "BackEnd Developer";
  };

  type FullstackDev = FontEndDev & BackEndDev;

  const fullstackDeveloper: FullstackDev = {
    skills: ["HTML", "CSS", "EXPRESS"],
    designation1: "FontEnd Developer",
    designation2: "BackEnd Developer",
  };
}
