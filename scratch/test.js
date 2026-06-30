// scratch/test.js
// Verification script for the Glory Simon Interiors Workflow API.

const http = require('http');
const assert = require('assert');
const app = require('../backend/server');

function makeRequest(port, options, postData) {
    return new Promise((resolve, reject) => {
        const req = http.request(
            {
                hostname: '127.0.0.1',
                port,
                ...options
            },
            (res) => {
                let data = '';
                res.on('data', (chunk) => {
                    data += chunk;
                });
                res.on('end', () => {
                    resolve({
                        statusCode: res.statusCode,
                        headers: res.headers,
                        body: data
                    });
                });
            }
        );

        req.on('error', reject);

        if (postData) {
            req.write(postData);
        }

        req.end();
    });
}

function parseJson(response) {
    try {
        return JSON.parse(response.body);
    } catch (error) {
        throw new Error(`Expected JSON response but received: ${response.body}`);
    }
}

async function runTests(port) {
    console.log('=== RUNNING API TESTS ===');

    let res = await makeRequest(port, {
        path: '/api/projects',
        method: 'GET'
    });

    assert.strictEqual(res.statusCode, 200, 'GET /api/projects should succeed');
    const listBody = parseJson(res);
    assert.ok(Array.isArray(listBody.projects), 'projects should be an array');
    assert.ok(listBody.metrics, 'metrics should be present');
    assert.strictEqual(listBody.projects[0].current_stage, 'QUOTATION');
    console.log('PASS: listed projects and metrics');

    const advanceBody = JSON.stringify({
        targetStage: 'DESIGN',
        changedBy: 'Ananya Roy',
        remarks: 'Advancing to Design stage for design review.'
    });

    res = await makeRequest(port, {
        path: '/api/projects/1/stage',
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            'Content-Length': Buffer.byteLength(advanceBody)
        }
    }, advanceBody);

    assert.strictEqual(res.statusCode, 200, 'QUOTATION -> DESIGN should be valid');
    assert.strictEqual(parseJson(res).project.current_stage, 'DESIGN');
    console.log('PASS: allowed immediate forward transition');

    const rollbackBody = JSON.stringify({
        targetStage: 'QUOTATION',
        changedBy: 'Ananya Roy',
        remarks: 'Rolling back to Quotation to revise line items.'
    });

    res = await makeRequest(port, {
        path: '/api/projects/1/stage',
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            'Content-Length': Buffer.byteLength(rollbackBody)
        }
    }, rollbackBody);

    assert.strictEqual(res.statusCode, 200, 'DESIGN -> QUOTATION rollback should be valid');
    assert.strictEqual(parseJson(res).project.current_stage, 'QUOTATION');
    console.log('PASS: allowed rollback transition');

    const invalidJumpBody = JSON.stringify({
        targetStage: 'EXECUTION',
        changedBy: 'Ananya Roy',
        remarks: 'Trying to skip stages.'
    });

    res = await makeRequest(port, {
        path: '/api/projects/1/stage',
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            'Content-Length': Buffer.byteLength(invalidJumpBody)
        }
    }, invalidJumpBody);

    assert.strictEqual(res.statusCode, 400, 'QUOTATION -> EXECUTION should be blocked');
    assert.match(parseJson(res).error, /Out-of-order forward transition blocked/);
    console.log('PASS: blocked skipped forward transition');
}

const server = app.listen(0, async () => {
    const { port } = server.address();

    try {
        await runTests(port);
        console.log('\nAll API tests passed.');
    } catch (error) {
        console.error('\nAPI tests failed.');
        console.error(error);
        process.exitCode = 1;
    } finally {
        server.close();
    }
});
