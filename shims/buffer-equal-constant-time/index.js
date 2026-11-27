'use strict';
// Stand-in for buffer-equal-constant-time@1.0.1, pulled in by
// @mondrian-framework/model -> jsonwebtoken -> jws -> jwa. That release reads
// `require('buffer').SlowBuffer.prototype` at load time, and Node.js 26 removed
// SlowBuffer, so merely loading it throws. It is unmaintained, and even the
// latest jwa still depends on it. Same API, backed by crypto.timingSafeEqual.
const {Buffer} = require('buffer');
const {timingSafeEqual} = require('crypto');

function bufferEq(a, b) {
  if (!Buffer.isBuffer(a) || !Buffer.isBuffer(b)) return false;
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

const origBufEqual = Buffer.prototype.equal;

bufferEq.install = function () {
  Buffer.prototype.equal = function equal(that) {
    return bufferEq(this, that);
  };
};

bufferEq.restore = function () {
  Buffer.prototype.equal = origBufEqual;
};

module.exports = bufferEq;
