#!/bin/bash

# 🚄 Railway Navigation System - Setup Script
# This script will set up the complete development environment

echo "🚄 Setting up Railway Navigation System..."
echo "=========================================="

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if Node.js is installed
check_node() {
    if ! command -v node &> /dev/null; then
        print_error "Node.js is not installed. Please install Node.js 16+ first."
        exit 1
    fi
    
    NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
    if [ "$NODE_VERSION" -lt 16 ]; then
        print_error "Node.js version 16+ is required. Current version: $(node -v)"
        exit 1
    fi
    
    print_success "Node.js $(node -v) is installed"
}

# Check if npm is installed
check_npm() {
    if ! command -v npm &> /dev/null; then
        print_error "npm is not installed. Please install npm first."
        exit 1
    fi
    
    print_success "npm $(npm -v) is installed"
}

# Check if PostgreSQL is installed
check_postgres() {
    if ! command -v psql &> /dev/null; then
        print_warning "PostgreSQL is not installed. You'll need to install it manually."
        print_warning "Visit: https://www.postgresql.org/download/"
    else
        print_success "PostgreSQL is installed"
    fi
}

# Check if Redis is installed
check_redis() {
    if ! command -v redis-server &> /dev/null; then
        print_warning "Redis is not installed. You'll need to install it manually."
        print_warning "Visit: https://redis.io/download"
    else
        print_success "Redis is installed"
    fi
}

# Create environment file
setup_env() {
    print_status "Setting up environment configuration..."
    
    if [ ! -f .env ]; then
        cp env.example .env
        print_success "Created .env file from template"
        print_warning "Please edit .env file with your configuration"
    else
        print_warning ".env file already exists"
    fi
}

# Install dependencies
install_dependencies() {
    print_status "Installing root dependencies..."
    npm install
    
    print_status "Installing backend dependencies..."
    cd backend
    npm install
    cd ..
    
    print_status "Installing frontend dependencies..."
    cd frontend
    npm install
    cd ..
    
    print_success "All dependencies installed"
}

# Create necessary directories
create_directories() {
    print_status "Creating necessary directories..."
    
    mkdir -p backend/uploads
    mkdir -p backend/logs
    mkdir -p qr-codes
    mkdir -p vr-content
    mkdir -p docs
    
    print_success "Directories created"
}

# Setup database
setup_database() {
    print_status "Setting up database..."
    
    # Check if .env exists
    if [ ! -f .env ]; then
        print_error ".env file not found. Please run setup again after creating .env"
        return
    fi
    
    # Extract database URL from .env
    DATABASE_URL=$(grep DATABASE_URL .env | cut -d'=' -f2)
    
    if [ -z "$DATABASE_URL" ]; then
        print_warning "DATABASE_URL not found in .env. Please configure it manually."
        return
    fi
    
    print_status "Database URL found. You'll need to create the database manually."
    print_status "Run: createdb railway_nav (or use your preferred method)"
}

# Create initial data
create_seed_data() {
    print_status "Creating seed data..."
    
    # This would be implemented in the backend
    print_warning "Seed data creation will be available after backend setup"
}

# Setup Git hooks (optional)
setup_git_hooks() {
    if [ -d .git ]; then
        print_status "Setting up Git hooks..."
        
        # Create pre-commit hook
        cat > .git/hooks/pre-commit << 'EOF'
#!/bin/bash
echo "Running pre-commit checks..."
npm run lint
npm run test
EOF
        
        chmod +x .git/hooks/pre-commit
        print_success "Git hooks configured"
    fi
}

# Display next steps
show_next_steps() {
    echo ""
    echo "🎉 Setup completed successfully!"
    echo "================================="
    echo ""
    echo "Next steps:"
    echo "1. Edit .env file with your configuration"
    echo "2. Set up PostgreSQL database"
    echo "3. Set up Redis (optional for development)"
    echo "4. Get API keys for Mapbox and Firebase"
    echo "5. Run: npm run dev (to start development servers)"
    echo ""
    echo "Documentation:"
    echo "- README.md - Project overview and setup"
    echo "- TODO.md - Development checklist"
    echo "- backend/README.md - Backend documentation"
    echo "- frontend/README.md - Frontend documentation"
    echo ""
    echo "Useful commands:"
    echo "- npm run dev - Start development servers"
    echo "- npm run build - Build for production"
    echo "- npm test - Run tests"
    echo "- npm run lint - Run linting"
    echo ""
}

# Main setup function
main() {
    echo "Starting setup process..."
    echo ""
    
    # Check prerequisites
    check_node
    check_npm
    check_postgres
    check_redis
    
    echo ""
    
    # Setup project
    setup_env
    create_directories
    install_dependencies
    setup_database
    setup_git_hooks
    
    echo ""
    
    # Show next steps
    show_next_steps
}

# Run main function
main "$@" 