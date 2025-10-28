import { expect } from 'chai';
import Mtrx from 'mtrx';

describe('Matrix operations using Mtrx library', function() {

    describe('Matrix Creation', function() {
        it('should create a matrix with correct dimensions and values', function() {
            const data = [[1, 2], [3, 4]];
            const matrix = new Mtrx(data);
            expect(matrix.rows).to.equal(2);
            expect(matrix.cols).to.equal(2);
            expect(matrix.get(0, 1)).to.equal(2);
            expect(matrix.get(1, 0)).to.equal(3);
        });
    });

    describe('Matrix Addition', function() {
        it('should correctly add two matrices', function() {
            const m1 = new Mtrx([[1, 2], [3, 4]]);
            const m2 = new Mtrx([[5, 6], [7, 8]]);
            const result = m1.add(m2);

            expect(result.get(0, 0)).to.equal(6);
            expect(result.get(0, 1)).to.equal(8);
            expect(result.get(1, 0)).to.equal(10);
            expect(result.get(1, 1)).to.equal(12);
        });
    });

    describe('Matrix Multiplication', function() {
        it('should correctly multiply two matrices', function() {
            const m1 = new Mtrx([[1, 2], [3, 4]]);
            const m2 = new Mtrx([[5, 6], [7, 8]]);
            const result = m1.mul(m2);

            expect(result.get(0, 0)).to.equal(19);
            expect(result.get(0, 1)).to.equal(22);
            expect(result.get(1, 0)).to.equal(43);
            expect(result.get(1, 1)).to.equal(50);
        });
    });

    describe('Matrix Transposition', function() {
        it('should correctly transpose the matrix', function() {
            const matrix = new Mtrx([[1, 2, 3], [4, 5, 6]]);
            const transposed = matrix.T();

            expect(transposed.rows).to.equal(3);
            expect(transposed.cols).to.equal(2);
            expect(transposed.get(0, 0)).to.equal(1);
            expect(transposed.get(1, 0)).to.equal(2);
            expect(transposed.get(2, 1)).to.equal(6);
        });
    });

    describe('Matrix Determinant', function() {
        it('should calculate the determinant of a 2x2 matrix', function() {
            const matrix = new Mtrx([[4, 6], [3, 8]]);
            const det = matrix.det;
            expect(det).to.equal(14);
        });

        it('should return NaN for non-square matrix', function() {
            const matrix = new Mtrx([[1, 2, 3], [4, 5, 6]]);
            const det = matrix.det;
            expect(det).to.be.NaN;
        });
    });
});