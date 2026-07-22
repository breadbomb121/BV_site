function resizeCanvasToDisplaySize(canvas) {
  // Lookup the size the browser is displaying the canvas in CSS pixels.
  const displayWidth  = canvas.clientWidth;
  const displayHeight = canvas.clientHeight;
 
  // Check if the canvas is not the same size.
  const needResize = canvas.width  !== displayWidth ||
                     canvas.height !== displayHeight;
 
  if (needResize) {
    // Make the canvas the same size
    canvas.width  = displayWidth;
    canvas.height = displayHeight;
  }
 
  return needResize;
}

function createShader(gl, type, source) {
	var shader = gl.createShader(type);
	gl.shaderSource(shader, source);
	gl.compileShader(shader);
	var success = gl.getShaderParameter(shader, gl.COMPILE_STATUS);
	if (success) {
		return shader;
  	}
 
  	console.log(gl.getShaderInfoLog(shader));
  	gl.deleteShader(shader);
}

async function loadShader(gl, path, type) {
    const response = await fetch(path);

    if (!response.ok) {
        throw new Error(`Failed to load ${path}`);
    }

    let shaderText = await response.text();

	var shader = gl.createShader(type);
	gl.shaderSource(shader, shaderText);
	gl.compileShader(shader);
	var success = gl.getShaderParameter(shader, gl.COMPILE_STATUS)
	if (success) {
  		return shader;
  	}
 
  	console.log(gl.getShaderInfoLog(shader));
  	gl.deleteShader(shader);
}

function createProgram(gl, vertexShader, fragmentShader) {
  const program = gl.createProgram();
  gl.attachShader(program, vertexShader);
  gl.attachShader(program, fragmentShader);
  gl.linkProgram(program);

  var success = gl.getProgramParameter(program, gl.LINK_STATUS);
  if (success) {
    return program;
  }
 
  console.log(gl.getProgramInfoLog(program));
  gl.deleteProgram(program);
}

async function setup(gl) {
	const vertexShader = await loadShader(gl, "/static/shaders/vertex.glsl", gl.VERTEX_SHADER);
	const fragmentShader = await loadShader(gl, "/static/shaders/fragment.glsl", gl.FRAGMENT_SHADER);

	const program = createProgram(gl, vertexShader, fragmentShader);
	return {
		vertex: vertexShader,
		fragment: fragmentShader,
		program: program
	}
	
}



var image = new Image();
image.src = "/static/img/spark.png";  // MUST BE SAME DOMAIN!!!
image.onload = function() {
	render(image);
}

function setRectangle(gl, x, y, width, height) {
  var x1 = x;
  var x2 = x + width;
  var y1 = y;
  var y2 = y + height;
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
     x1, y1,
     x2, y1,
     x1, y2,
     x1, y2,
     x2, y1,
     x2, y2,
  ]), gl.STATIC_DRAW);
}

async function render(image) {
	//Canvas and program
	const canvas = document.querySelector("#bg-canvas");
	const gl = canvas.getContext("webgl2");
	let {fragment, vertex, program} = await setup(gl);
	
	//Define attribues for position and texture coordinates
	const positionAttributeLocation = gl.getAttribLocation(program, "a_position");
  	const texCoordAttributeLocation = gl.getAttribLocation(program, "a_texCoord");
	

	// lookup uniforms
  	const resolutionLocation = gl.getUniformLocation(program, "u_resolution");
    const imageLocation = gl.getUniformLocation(program, "u_image");

	const vao = gl.createVertexArray();
	gl.bindVertexArray(vao);

	const positionBuffer = gl.createBuffer();
	gl.enableVertexAttribArray(positionAttributeLocation);
	gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);

	// Tell the attribute how to get data out of positionBuffer (ARRAY_BUFFER)
	const size = 2;          // 2 components per iteration
	const type = gl.FLOAT;   // the data is 32bit floats
	const normalize = false; // don't normalize the data
	const stride = 0;        // 0 = move forward size * sizeof(type) each iteration to get the next position
	let offset = 0;        // start at the beginning of the buffer
	gl.vertexAttribPointer(
    positionAttributeLocation, size, type, normalize, stride, offset);
	

	const texCoordBuffer = gl.createBuffer();
  	gl.bindBuffer(gl.ARRAY_BUFFER, texCoordBuffer);
  	gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
    	0.0,  0.0,
      	1.0,  0.0,
      	0.0,  1.0,
      	0.0,  1.0,
      	1.0,  0.0,
      	1.0,  1.0,
  	]), gl.STATIC_DRAW);
	
	const texture = gl.createTexture();
	gl.activeTexture(gl.TEXTURE0 + 0);
	gl.bindTexture(gl.TEXTURE_2D, texture);

	gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  	gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  	gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
  	gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);

	// Upload the image into the texture.
	const mipLevel = 0;               // the largest mip
	const internalFormat = gl.RGBA;   // format we want in the texture
	const srcFormat = gl.RGBA;        // format of data we are supplying
	const srcType = gl.UNSIGNED_BYTE; // type of data we are supplying
	gl.texImage2D(gl.TEXTURE_2D,
                mipLevel,
                internalFormat,
                srcFormat,
                srcType,
                image);

	resizeCanvasToDisplaySize(gl.canvas);
	gl.viewport(0, 0, gl.canvas.width, gl.canvas.height);

	// Clear the canvas
  	gl.clearColor(0, 0, 0, 0);
  	gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

	// Tell it to use our program (pair of shaders)
  	gl.useProgram(program);

  	// Bind the attribute/buffer set we want.
  	gl.bindVertexArray(vao);

	gl.uniform2f(resolutionLocation, gl.canvas.width, gl.canvas.height);
	
	gl.uniform1i(imageLocation, 0);

	gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
	setRectangle(gl, 0, 0, image.width, image.height);


	// Draw the rectangle.
	const primitiveType = gl.TRIANGLES;
	const offset_1 = 0;
	const count = 6;
	gl.drawArrays(primitiveType, offset_1, count);
}


export {setup, resizeCanvasToDisplaySize}

