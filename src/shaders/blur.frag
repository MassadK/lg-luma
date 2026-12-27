uniform sampler2D u_texture;
// One pass of the frozen-backdrop blur. zero w: shrink the screen copy (and flip it so v runs
// down, like the paint shader's glass coordinates); otherwise a Gaussian along xy.
uniform vec4 u_pass;
varying PAINT_PRECISION vec2 v_uv;
void main() {
    if (u_pass.w < 0.5) {
        vec2 uv = vec2(v_uv.x, 1.0 - v_uv.y);
        vec2 o = u_pass.xy;
        gl_FragColor = vec4(0.25 * (
            texture2D(u_texture, uv + vec2(-o.x, -o.y)).rgb +
            texture2D(u_texture, uv + vec2(o.x, -o.y)).rgb +
            texture2D(u_texture, uv + vec2(-o.x, o.y)).rgb +
            texture2D(u_texture, uv + vec2(o.x, o.y)).rgb), 1.0);
        return;
    }
    // 13 taps, sigma 3 texels: linear sampling folds pairs of texels into one tap.
    vec2 s = u_pass.xy;
    vec3 color = texture2D(u_texture, v_uv).rgb * 0.13514;
    color += (texture2D(u_texture, v_uv + s * 1.4584).rgb +
        texture2D(u_texture, v_uv - s * 1.4584).rgb) * 0.23604;
    color += (texture2D(u_texture, v_uv + s * 3.4040).rgb +
        texture2D(u_texture, v_uv - s * 3.4040).rgb) * 0.13736;
    color += (texture2D(u_texture, v_uv + s * 5.3518).rgb +
        texture2D(u_texture, v_uv - s * 5.3518).rgb) * 0.05903;
    gl_FragColor = vec4(color, 1.0);
}
