import {
  Scene,
  Group,
  Mesh,
  ExtrudeGeometry,
  ShaderMaterial,
  OrthographicCamera,
  Shape,
  SphereGeometry,
  TorusGeometry,
  DoubleSide,
  type BufferGeometry,
} from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

export const stages = [
  "fold",
  "build",
  "grow",
  "launch",
  "web",
  "search",
  "chat",
  "finish",
] as const;
export type Stage = (typeof stages)[number];

// Studio lights, dark flags and floor reflected across the curved bevels.
// Procedural shading keeps the model independent of an external HDR file.
function metal(paint: number) {
  return new ShaderMaterial({
    side: DoubleSide,
    uniforms: { paint: { value: paint } },
    vertexShader: `
    varying vec3 n;
    varying vec3 p;
    void main(){
      vec4 view=modelViewMatrix*vec4(position,1.);
      p=view.xyz;
      n=normalize(normalMatrix*normal);
      gl_Position=projectionMatrix*view;
    }
  `,
    fragmentShader: `
    varying vec3 n;
    varying vec3 p;
    uniform float paint;
    float band(float x,float a,float b,float blur){
      return smoothstep(a-blur,a+blur,x)*(1.-smoothstep(b-blur,b+blur,x));
    }
    void main(){
      vec3 N=normalize(n);
      if(!gl_FrontFacing)N=-N;
      vec3 v=normalize(vec3(-p.xy*.0035,1.));
      vec3 r=reflect(-v,N);
      float k=r.y+.33*r.x+.16*r.z-p.y*.007-p.x*.004;
      float l=r.x-.45*r.y+p.x*.009+.005*p.y;
      float fresnel=pow(1.-max(0.,dot(N,v)),3.);
      float floorLight=smoothstep(-1.3,-.2,k);
      vec3 silver=mix(vec3(.24,.27,.32),vec3(.96,.98,1.),floorLight);
      silver=mix(silver,vec3(.07,.08,.105),smoothstep(-.25,.15,k));
      silver=mix(silver,vec3(.65,.68,.72),smoothstep(.14,.85,k));
      silver=mix(silver,vec3(1.),band(k,.68,.93,.12)*.95);
      silver*=1.-.85*band(l,-.9,-.35,.1);
      silver=mix(silver,vec3(.97,.985,1.),band(l,-.17,.31,.15)*.94);
      silver=mix(silver,vec3(.94,.965,1.),band(l,.52,.8,.04)*.82);
      silver=mix(silver,vec3(.06,.07,.08),band(k,.045,.115,.012)*.75);
      silver+=.2*band(l,.47,.49,.007);
      float white=band(k,.76,.89,.08)*.65+band(l,-.4,-.32,.02)*.45+band(k,-.45,-.43,.015)*.5;
      vec3 enamel=mix(vec3(.50,.064,.003),vec3(1.,.30,.005),smoothstep(-.75,.35,k));
      enamel+=vec3(.19,.17,.08)*band(l,-.2,.55,.22);
      enamel+=vec3(.38,.51,.55)*white;
      vec3 col=mix(silver,enamel,paint);
      if(paint<0.) col=silver*.17+vec3(.02,.02,.024);
      col=mix(col,vec3(.98,.985,1.),fresnel*.85);
      float panel=dot(p.xy,vec2(.014,-.018))+.28*r.x+.4*r.y;
      vec3 mirror=mix(vec3(.23,.26,.31),vec3(.98,.99,1.),smoothstep(-1.4,-.8,panel));
      mirror=mix(mirror,vec3(.17,.19,.23),smoothstep(-.84,-.36,panel));
      mirror=mix(mirror,vec3(.96,.98,1.),smoothstep(-.35,-.12,panel));
      mirror=mix(mirror,vec3(.48,.51,.56),smoothstep(-.14,.44,panel));
      mirror+=.27*band(panel,-1.16,-.98,.08)+.18*band(panel,-.27,-.23,.018);
      mirror+=.22*band(panel,.25,.75,.24);
      float face=smoothstep(.75,.91,N.z);
      if(paint==0.)col=mix(col,mirror,face*.94);
      if(paint>0.)col=mix(col,vec3(1.0,.275,.018)+.16*band(panel,.14,.36,.21)-.16*band(panel,-.88,-.25,.35),face*.91);
      gl_FragColor=vec4(col,1.);
    }
  `,
  });
}
export function createArt() {
  const scene = new Scene();
  const camera = new OrthographicCamera(-80, 80, 68, -68, 0.1, 700);
  camera.position.z = 320;
  const chrome = metal(0),
    orange = metal(1),
    graphite = metal(-1);
  type Material = typeof chrome;
  const group = new Group(),
    orbit = new Group();
  scene.add(group, orbit);
  const decks = new Map<Stage, Group>();
  const geometries = new Set<BufferGeometry>();
  function add(
    parent: Group,
    geo: BufferGeometry,
    mat: Material,
    x = 0,
    y = 0,
    z = 0,
  ) {
    geometries.add(geo);
    const mesh = new Mesh(geo, mat);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  }
  function cut(
    parent: Group,
    coords: number[][],
    mat: Material,
    depth = 10,
    bevel = 1.4,
  ) {
    const path = new Shape();
    coords.forEach(([x, y], i) => {
      if (!i) path.moveTo(x - 50, 50 - y);
      else path.lineTo(x - 50, 50 - y);
    });
    path.closePath();
    const geo = new ExtrudeGeometry(path, {
      depth,
      bevelSegments: 6,
      bevelThickness: bevel,
      bevelSize: bevel,
      steps: 1,
    });
    return add(parent, geo, mat, 0, 0, -depth / 2);
  }
  const makeDeck = (name: Stage) => {
    const deck = new Group();
    group.add(deck);
    decks.set(name, deck);
    return deck;
  };
  const fold = makeDeck("fold");
  const left = [
    [3, 39],
    [20, 12],
    [64, 12],
    [54, 29],
    [24, 29],
    [52, 44],
    [42, 60],
    [10, 48],
    [5, 45],
  ];
  const right = [
    [75, 12],
    [96, 12],
    [49, 90],
    [28, 90],
  ];
  const tail = [
    [7, 58],
    [39, 73],
    [28, 90],
  ];
  for (const [coords, mat] of [
    [left, chrome],
    [right, orange],
    [tail, chrome],
  ] as const) {
    const part = new Group();
    fold.add(part);
    cut(part, coords, mat, 11, 1.3);
    cut(part, coords, graphite, 1, 0.85).position.z = -8.3;
    cut(part, coords, mat, 2, 1.2).position.z = -11.3;
  }
  decks.set("finish", fold);
  const build = makeDeck("build");
  for (let i = 0; i < 3; i++) {
    const plate = new Group();
    build.add(plate);
    add(
      plate,
      new RoundedBoxGeometry(64, 7, 64, 6, 3.4),
      i === 1 ? orange : chrome,
    );
    add(plate, new RoundedBoxGeometry(61, 2, 61, 4, 0.9), graphite, 0, -4, 0);
  }
  const grow = makeDeck("grow");
  for (let i = 0; i < 4; i++) {
    const h = 19 + i * 14;
    add(
      grow,
      new RoundedBoxGeometry(16, h, 23, 6, 3),
      i === 3 ? orange : chrome,
      i * 22 - 33,
      -37 + h / 2,
    );
  }
  const launch = makeDeck("launch");
  for (let i = 0; i < 3; i++)
    add(
      launch,
      new TorusGeometry(43 - i * 13, 4.8, 24, 96),
      i === 1 ? orange : chrome,
    );
  add(launch, new SphereGeometry(9, 32, 24), orange);
  const knob = new SphereGeometry(2.3, 24, 18);
  const web = makeDeck("web");
  add(web, new RoundedBoxGeometry(92, 64, 7, 6, 3.4), chrome);
  add(web, new RoundedBoxGeometry(92, 13, 9, 6, 3.4), orange, 0, 25.5, 2);
  for (let i = 0; i < 3; i++) add(web, knob, chrome, -38 + i * 7, 25.5, 7.5);
  add(web, new RoundedBoxGeometry(36, 32, 6, 5, 2.4), graphite, -22, -8, 8);
  add(web, new RoundedBoxGeometry(34, 6, 5, 5, 2.2), graphite, 21, 5, 7);
  add(web, new RoundedBoxGeometry(34, 6, 5, 5, 2.2), graphite, 21, -6, 7);
  add(web, new RoundedBoxGeometry(23, 9, 7, 5, 3), orange, 15.5, -19.5, 9);
  const search = makeDeck("search");
  add(search, new TorusGeometry(29, 5.4, 28, 110), chrome, -11, 11);
  for (let i = 0; i < 3; i++) {
    const h = 13 + i * 9;
    add(
      search,
      new RoundedBoxGeometry(9, h, 9, 5, 2.2),
      i === 2 ? orange : graphite,
      -24 + i * 13,
      -5 + h / 2,
    );
  }
  const handle = add(
    search,
    new RoundedBoxGeometry(13, 46, 13, 6, 5.5),
    orange,
    27,
    -27,
  );
  handle.rotation.z = Math.PI / 4;
  const chat = makeDeck("chat");
  const bubble = (mat: Material, dots: Material, flip: 1 | -1) => {
    const part = new Group();
    chat.add(part);
    add(part, new RoundedBoxGeometry(62, 38, 11, 8, 5.4), mat);
    cut(
      part,
      [
        [50 - 22 * flip, 64],
        [50 - 4 * flip, 64],
        [50 - 24 * flip, 82],
      ],
      mat,
      7,
      1.4,
    );
    for (let i = 0; i < 3; i++)
      add(part, knob, dots, i * 14 - 14, 0, 6).scale.setScalar(1.7);
  };
  bubble(chrome, orange, 1);
  bubble(orange, chrome, -1);
  const unit = new SphereGeometry(1, 44, 32);
  const balls = [
    [-55, 30, 5, 5.8],
    [53, -23, 12, 8.3],
    [22, 49, -20, 3.5],
    [-42, -37, 20, 3.4],
  ];
  const satellites = balls.map(([x, y, z, size], i) => {
    const sphere = add(
      orbit,
      unit,
      i === 0 || i === 3 ? orange : chrome,
      x,
      y,
      z,
    );
    sphere.scale.setScalar(size);
    return sphere;
  });
  const ring = add(orbit, new TorusGeometry(63, 0.087, 6, 140), graphite);
  ring.rotation.order = "ZXY";
  ring.rotation.z = 0.37;
  ring.rotation.x = 1.23;
  const arc = add(
    orbit,
    new TorusGeometry(59, 0.065, 6, 140, Math.PI * 1.24),
    chrome,
  );
  arc.rotation.order = "ZXY";
  arc.rotation.z = -0.6;
  arc.rotation.x = 1.04;
  function pose(stage: Stage, scroll = 0, time = 0, mx = 0, my = 0) {
    const deck = decks.get(stage)!;
    for (const part of group.children) part.visible = part === deck;
    const phase = Math.sin(time * 0.9);
    group.position.set(0, 1.35 * phase, 0);
    group.rotation.order = "YXZ";
    group.rotation.set(
      -0.23 + my * 0.24 + phase * 0.07 + scroll * 0.55,
      0.38 + mx * 0.36 + 0.12 * Math.sin(time * 0.63) + scroll * 0.87,
      0.11 + scroll * 0.28,
    );
    group.scale.setScalar(1.04);
    fold.children.forEach((part, i) => {
      const split =
        (stage === "finish" ? Math.max(-scroll, 0) : Math.max(scroll, 0)) **
        1.4;
      part.position.set(
        (i === 0 ? -28 : 18) * split,
        (i === 0 ? 32 : -25) * split,
        split * (i - 1) * 35,
      );
      part.rotation.y = split * (i - 1) * 1.8;
    });
    if (stage === "build") {
      group.rotation.set(
        0.49 + my * 0.21 + phase * 0.06,
        -0.68 + scroll * 0.8 + mx * 0.34,
        -0.13,
      );
      deck.children.forEach((m, i) => {
        m.position.y = (1 - i) * (22 + phase * 1.4 + scroll * 12);
        m.rotation.y = scroll * (i - 1) * 0.53;
      });
    }
    if (stage === "grow") {
      group.rotation.set(
        0.3 + my * 0.3,
        -0.36 + scroll * 0.36 + mx * 0.36,
        -0.08,
      );
      deck.children.forEach((m, i) => {
        m.scale.y =
          1 + Math.sin(time * 1.5 + i) * 0.055 + Math.min(scroll, 0) * 0.7;
        m.position.y = -37 + ((19 + i * 14) * m.scale.y) / 2;
      });
    }
    if (stage === "launch") {
      deck.children.forEach((m, i) => {
        m.rotation.y =
          scroll * (i + 1) * 1.35 + Math.sin(time * 0.9 + i) * 0.32;
        m.rotation.x = 0.12 * i;
      });
    }
    if (stage === "web" || stage === "search" || stage === "chat") {
      group.rotation.set(
        0.16 + my * 0.24 + phase * 0.05 + scroll * 0.3,
        -0.46 + mx * 0.36 + 0.1 * Math.sin(time * 0.63) + scroll * 0.6,
        0.04 + scroll * 0.1,
      );
    }
    if (stage === "chat") {
      deck.children.forEach((part, i) => {
        const side = i ? 1 : -1;
        part.position.set(
          side * (13 + scroll * 7),
          -side * (21 + phase * 1.2),
          side * (8 + scroll * 14),
        );
      });
    }
    orbit.rotation.z = scroll * 0.6 + phase * 0.09;
    orbit.rotation.y = mx * 0.13;
    satellites.forEach((s, i) => {
      s.position.y = balls[i][1] + Math.sin(time * 1.35 + i) * 3.2;
    });
  }
  return {
    scene,
    camera,
    pose,
    dispose() {
      geometries.forEach((geo) => geo.dispose());
      chrome.dispose();
      orange.dispose();
      graphite.dispose();
    },
  };
}
