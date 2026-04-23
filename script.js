const name = "Zara Darkbane";
const characterClass = "Hechicera";
const level = 7;
let health = 80;
let mana = 120;
const attack = 45;
const defense = 30;

function calculateDamage(attackValue, defenseValue) {
  const damage = attackValue - defenseValue;
  return damage < 0 ? 0 : damage;
}
    
const isAlive = (healthValue) => healthValue > 0;

const canCastSpell = (currentMana, spellCost, isStunned) =>
  currentMana >= spellCost && !isStunned;

function getPresentation(nameValue, classValue, levelValue) {
  return `${nameValue} — ${classValue} (Nivel ${levelValue})`;
}

console.log(getPresentation(name, characterClass, level));
console.log("Daño:", calculateDamage(attack, defense));
console.log("Sigue vivo:", isAlive(health));
console.log("Puede lanzar hechizo:", canCastSpell(mana, 30, false));