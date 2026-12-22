const original = {
  name: "서연",
  profile: { role: "frontend" },
};

// 얕은 복사: 1단계는 새 객체지만 중첩 객체(profile)는 같은 주소를 공유함
const shallow = { ...original };
shallow.name = "지우";
shallow.profile.role = "backend";

console.log("얕은 복사 후 original.name:", original.name);
console.log("얕은 복사 후 original.profile.role:", original.profile.role);
console.log("original.profile === shallow.profile:", original.profile === shallow.profile);

// 깊은 복사: 중첩 객체까지 모두 새로 복제해 완전히 분리됨
const deep = structuredClone(original);
deep.profile.role = "fullstack";

console.log("깊은 복사 후 original.profile.role:", original.profile.role);
console.log("깊은 복사 후 deep.profile.role:", deep.profile.role);
console.log("original.profile === deep.profile:", original.profile === deep.profile);
