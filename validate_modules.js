// Module validation script for Personal Dashboard
// This script tests that all modules are properly defined and have required methods

console.log('=== Personal Dashboard Module Validation ===');

// Test Storage module
console.log('\n1. Testing Storage module...');
if (typeof Storage !== 'undefined') {
    console.log('✓ Storage module exists');
    
    const requiredMethods = ['isAvailable', 'get', 'set', 'showWarningIfUnavailable'];
    let allMethodsExist = true;
    
    requiredMethods.forEach(method => {
        if (typeof Storage[method] === 'function') {
            console.log(`✓ Storage.${method}() exists`);
        } else {
            console.log(`✗ Storage.${method}() missing`);
            allMethodsExist = false;
        }
    });
    
    if (allMethodsExist) {
        console.log('✓ Storage module validation passed');
    }
} else {
    console.log('✗ Storage module not found');
}

// Test Greeting module
console.log('\n2. Testing Greeting module...');
if (typeof Greeting !== 'undefined') {
    console.log('✓ Greeting module exists');
    
    const requiredMethods = ['getGreeting', 'formatTime', 'formatDate', 'render', 'init'];
    let allMethodsExist = true;
    
    requiredMethods.forEach(method => {
        if (typeof Greeting[method] === 'function') {
            console.log(`✓ Greeting.${method}() exists`);
        } else {
            console.log(`✗ Greeting.${method}() missing`);
            allMethodsExist = false;
        }
    });
    
    if (allMethodsExist) {
        console.log('✓ Greeting module validation passed');
        
        // Test greeting logic
        const testGreetings = [
            { hour: 6, expected: 'Good morning' },
            { hour: 14, expected: 'Good afternoon' },
            { hour: 19, expected: 'Good evening' },
            { hour: 23, expected: 'Good night' }
        ];
        
        testGreetings.forEach(test => {
            const result = Greeting.getGreeting(test.hour);
            if (result === test.expected) {
                console.log(`✓ Greeting for hour ${test.hour}: "${result}"`);
            } else {
                console.log(`✗ Greeting for hour ${test.hour}: expected "${test.expected}", got "${result}"`);
            }
        });
    }
} else {
    console.log('✗ Greeting module not found');
}

// Test Timer module
console.log('\n3. Testing Timer module...');
if (typeof Timer !== 'undefined') {
    console.log('✓ Timer module exists');
    
    const requiredMethods = ['init', 'start', 'stop', 'reset', 'tick', 'render', 'notify'];
    let allMethodsExist = true;
    
    requiredMethods.forEach(method => {
        if (typeof Timer[method] === 'function') {
            console.log(`✓ Timer.${method}() exists`);
        } else {
            console.log(`✗ Timer.${method}() missing`);
            allMethodsExist = false;
        }
    });
    
    if (allMethodsExist && Timer.state) {
        console.log('✓ Timer module validation passed');
        console.log(`✓ Timer initial state: ${Timer.state.remaining}s, running: ${Timer.state.running}`);
    }
} else {
    console.log('✗ Timer module not found');
}

// Test TaskList module
console.log('\n4. Testing TaskList module...');
if (typeof TaskList !== 'undefined') {
    console.log('✓ TaskList module exists');
    
    const requiredMethods = ['init', 'addTask', 'editTask', 'toggleTask', 'deleteTask', 'save', 'load', 'renderList'];
    let allMethodsExist = true;
    
    requiredMethods.forEach(method => {
        if (typeof TaskList[method] === 'function') {
            console.log(`✓ TaskList.${method}() exists`);
        } else {
            console.log(`✗ TaskList.${method}() missing`);
            allMethodsExist = false;
        }
    });
    
    if (allMethodsExist && Array.isArray(TaskList.tasks)) {
        console.log('✓ TaskList module validation passed');
        console.log(`✓ TaskList storage key: ${TaskList.TASKS_KEY}`);
    }
} else {
    console.log('✗ TaskList module not found');
}

// Test LinkPanel module
console.log('\n5. Testing LinkPanel module...');
if (typeof LinkPanel !== 'undefined') {
    console.log('✓ LinkPanel module exists');
    
    const requiredMethods = ['init', 'addLink', 'deleteLink', 'save', 'load', 'renderList'];
    let allMethodsExist = true;
    
    requiredMethods.forEach(method => {
        if (typeof LinkPanel[method] === 'function') {
            console.log(`✓ LinkPanel.${method}() exists`);
        } else {
            console.log(`✗ LinkPanel.${method}() missing`);
            allMethodsExist = false;
        }
    });
    
    if (allMethodsExist && Array.isArray(LinkPanel.links)) {
        console.log('✓ LinkPanel module validation passed');
        console.log(`✓ LinkPanel storage key: ${LinkPanel.LINKS_KEY}`);
    }
} else {
    console.log('✗ LinkPanel module not found');
}

console.log('\n=== Module Validation Complete ===');