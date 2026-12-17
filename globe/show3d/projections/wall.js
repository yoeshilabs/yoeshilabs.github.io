const FOOT=.078;export const DOMEMAP=`
uniform mat4 hDomeIn; vec3 hOld(vec3 X) { vec3 p = normalize((hDomeIn * vec4(X, 1.0)).xyz); p.y = ${FOOT} + abs(p.y - ${FOOT}); p = normalize(p); vec2 u = vec2(fract(atan(p.z, -p.x) / 6.28318530718), 1.0 - acos(clamp(p.y, -1.0, 1.0)) / 3.14159265359), dx = dFdx(u), dy = dFdy(u); dx.x -= floor(dx.x + 0.5); dy.x -= floor(dy.x + 0.5); return textureGrad(hWall, u, dx, dy).rgb; }
`;
