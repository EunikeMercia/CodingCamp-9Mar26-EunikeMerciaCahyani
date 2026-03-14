// Simple Node.js test to validate core functionality
// This tests the logic without DOM dependencies

// Mock localStorage for testing
global.localStorage = {
    data: {},
    getItem: function(key) { return this.data[key] || null; },
    setItem: function(key, value) { this.data[key] = value; },
    removeItem: function(key) { delete this.data[key]; },
    clear: function() { this.data = {}; }
};

// Mock crypto.randomUUID
global.crypto = {
    randomUUID: function() { return Date.now().toString() + Math.random().toString(36).substr(2, 9); }
};

// Load the app.js content and extract modules
const fs = require('fs');
const appContent = fs.readFileSync('js/app.js', 'utf8');

// Extract and evaluate the Storage module
const storageMatch = appContent.match(/const Storage = \{[\s\S]*?\};/);
if (storageMatch) {
    eval(storageMatch[0]);
}

// Extract and evaluate the Greeting module
const greetingMatch = appContent.match(/const Greeting = \{[\s\S]*?\};/);
if (greetingMatch) {
    eval(greetingMatch[0]);
}

// Extract and evaluate the Timer module
const timerMatch = appContent.match(/const Timer = \{[\s\S]*?\};/);
if (timerMatch) {
    eval(timerMatch[0]);
}

// Extract and evaluate the TaskList module
const taskListMatch = appContent.match(/const TaskList = \{[\s\S]*?\};/);
if (taskListMatch) {
    eval(taskListMatch[0]);
}

// Extract and evaluate the LinkPanel module
const linkPanelMatch = appContent.match(/const LinkPanel = \{[\s\S]*?\};/);
if (linkPanelMatch) {
    eval(linkPanelMatch[0]);
}

// Run tests
function runTests() {
    const results = [];
    
    console.log('Running Personal Dashboard Core Functionality Tests...\n');
    
    // Test 1: Storage functionality
    try {
        const isAvailable = Storage.isAvailable();
        results.push({ name: 'Storage.isAvailable()', pass: isAvailable });
        
        Storage.set('test', { value: 'test' });
        const retrieved = Storage.get('test');
        results.push({ name: 'Storage save/retrieve', pass: retrieved && retrieved.value === 'test' });
    } catch (e) {
        results.push({ name: 'Storage functionality', pass: false, error: e.message });
    }
    
    // Test 2: Greeting functionality
    try {
        const morning = Greeting.getGreeting(10);
        const afternoon = Greeting.getGreeting(15);
        const evening = Greeting.getGreeting(20);
        const night = Greeting.getGreeting(2);
        
        results.push({ name: 'Greeting morning', pass: morning === 'Good morning' });
        results.push({ name: 'Greeting afternoon', pass: afternoon === 'Good afternoon' });
        results.push({ name: 'Greeting evening', pass: evening === 'Good evening' });
        results.push({ name: 'Greeting night', pass: night === 'Good night' });
        
        const testDate = new Date('2024-01-15T10:30:00');
        const timeFormat = Greeting.formatTime(testDate);
        const dateFormat = Greeting.formatDate(testDate);
        
        results.push({ name: 'Time formatting', pass: timeFormat === '10:30' });
        results.push({ name: 'Date formatting', pass: dateFormat.includes('Monday') });
    } catch (e) {
        results.push({ name: 'Greeting functionality', pass: false, error: e.message });
    }
    
    // Test 3: Timer functionality
    try {
        Timer.reset();
        results.push({ name: 'Timer reset', pass: Timer.state.remaining === 1500 && !Timer.state.running });
        
        Timer.start();
        results.push({ name: 'Timer start', pass: Timer.state.running });
        
        Timer.stop();
        results.push({ name: 'Timer stop', pass: !Timer.state.running });
    } catch (e) {
        results.push({ name: 'Timer functionality', pass: false, error: e.message });
    }
    
    // Test 4: TaskList functionality
    try {
        TaskList.tasks = [];
        TaskList.addTask('Test task');
        results.push({ name: 'TaskList add task', pass: TaskList.tasks.length === 1 });
        
        TaskList.addTask('');
        results.push({ name: 'TaskList reject empty', pass: TaskList.tasks.length === 1 });
        
        const taskId = TaskList.tasks[0].id;
        TaskList.toggleTask(taskId);
        results.push({ name: 'TaskList toggle', pass: TaskList.tasks[0].completed });
        
        TaskList.editTask(taskId, 'Edited');
        results.push({ name: 'TaskList edit', pass: TaskList.tasks[0].description === 'Edited' });
        
        TaskList.deleteTask(taskId);
        results.push({ name: 'TaskList delete', pass: TaskList.tasks.length === 0 });
    } catch (e) {
        results.push({ name: 'TaskList functionality', pass: false, error: e.message });
    }
    
    // Test 5: LinkPanel functionality
    try {
        LinkPanel.links = [];
        LinkPanel.addLink('Google', 'https://google.com');
        results.push({ name: 'LinkPanel add link', pass: LinkPanel.links.length === 1 });
        
        LinkPanel.addLink('', 'https://example.com');
        results.push({ name: 'LinkPanel reject empty label', pass: LinkPanel.links.length === 1 });
        
        LinkPanel.addLink('Invalid', 'not-a-url');
        results.push({ name: 'LinkPanel reject invalid URL', pass: LinkPanel.links.length === 1 });
        
        const linkId = LinkPanel.links[0].id;
        LinkPanel.deleteLink(linkId);
        results.push({ name: 'LinkPanel delete', pass: LinkPanel.links.length === 0 });
    } catch (e) {
        results.push({ name: 'LinkPanel functionality', pass: false, error: e.message });
    }
    
    // Display results
    console.log('Test Results:');
    console.log('=============');
    
    let passed = 0;
    results.forEach(result => {
        const status = result.pass ? '✓ PASS' : '✗ FAIL';
        console.log(`${status}: ${result.name}`);
        if (result.error) {
            console.log(`  Error: ${result.error}`);
        }
        if (result.pass) passed++;
    });
    
    console.log(`\nSummary: ${passed}/${results.length} tests passed`);
    
    if (passed === results.length) {
        console.log('🎉 All core functionality tests PASSED!');
        return true;
    } else {
        console.log('❌ Some tests FAILED. Core functionality needs attention.');
        return false;
    }
}

// Run the tests
const success = runTests();
process.exit(success ? 0 : 1);