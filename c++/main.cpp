#include <GL/glut.h>

void display() {
    glClear(GL_COLOR_BUFFER_BIT); // Clear the color buffer

    glBegin(GL_TRIANGLES);        // Start drawing a triangle
        glVertex2f(-0.5f, -0.5f); // First vertex
        glVertex2f(0.5f, -0.5f);  
        glVertex2f(0.0f, 0.5f);  
    glEnd();

    glFlush();                    // Render now
}

int main(int argc, char** argv) {
    glutInit(&argc, argv);                     // Initialize GLUT
    glutCreateWindow("Simple Triangle");       // Create window
    glutDisplayFunc(display);                  // Register display callback
    glutMainLoop();                            // Enter event loop
    return 0;
}
