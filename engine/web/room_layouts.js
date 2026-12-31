// Window coordinates and blocking are in world units. The prop stays on the right.
function room(material, wall, floor, x, y, width, height, actorX, cameraX, cameraY) {
  return {material, wall, floor, x, y, width, height, actorX, cameraX, cameraY};
}

export const rooms = {
  bankDesk: room('arcade','#97544c','#b49c7b',-558,-496,322,394,-130,71,-38),
  claimOffice: room('logs','#925c36','#74442c',257,-448,488,212,-283,-55,-78),
  insula: room('fresco','#c48868','#b06347',-632,-443,239,233,-211,16,-8),
  courierInn: room('shoji','#bf965d','#baa36b',-662,-506,585,425,-107,92,-63),
  rationQueue: room('brick','#7b4a42','#72665d',-433,-514,795,169,-256,-25,-63),
  photoStudio: room('velvet','#395568','#54383b',-638,-592,350,579,-155,65,-105),
  wrongCrates: room('steel','#525e62','#676151',-707,-482,529,169,-287,-66,-56),
  dentalPedal: room('tile','#95aaa6','#d3b68c',248,-537,262,359,-131,64,-38),
  apothecary: room('timber','#bc895c','#664033',-546,-490,256,295,-193,35,-89),
  sandalShop: room('bamboo','#b98247','#ae9056',-601,-394,662,245,-275,-67,-14),
  pigeonLoft: room('roost','#82604b','#856244',-630,-428,482,313,-135,58,-47),
  hostelLoft: room('rafters','#6b4331','#925834',-475,-513,286,254,-238,-26,-89),
  projectionBooth: room('port','#343947','#464251',-564,-363,416,178,-186,45,-15),
  barberChair: room('salon','#538883','#895842',-580,-516,316,405,-234,-39,-61),
  petitionLine: room('gallery','#455f81','#ab967d',-480,-582,310,537,-269,-49,-89),
  royalBed: room('silk','#87374b','#754333',178,-525,349,409,-124,71,-52),
  forgeOfGods: room('lava','#563138','#64342d',-578,-392,435,289,-250,-31,-40),
  hadesGate: room('underworld','#302c4e','#363449',-658,-531,382,494,-129,67,-92),
};
