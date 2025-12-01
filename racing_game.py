import pygame
import random
import sys

# Initialize Pygame
pygame.init()

# Constants
SCREEN_WIDTH = 800
SCREEN_HEIGHT = 600
FPS = 60

# Colors
WHITE = (255, 255, 255)
BLACK = (0, 0, 0)
GRAY = (50, 50, 50)
RED = (200, 0, 0)
BLUE = (0, 0, 200)
GREEN = (0, 150, 0)
YELLOW = (255, 255, 0)
ORANGE = (255, 165, 0)

# Game Settings
LANE_WIDTH = 100
NUM_LANES = 4
ROAD_WIDTH = NUM_LANES * LANE_WIDTH
ROAD_X = (SCREEN_WIDTH - ROAD_WIDTH) // 2

# Setup Display
screen = pygame.display.set_mode((SCREEN_WIDTH, SCREEN_HEIGHT))
pygame.display.set_caption("Python Racing Game")
clock = pygame.time.Clock()

# Fonts
font_small = pygame.font.SysFont("Arial", 20)
font_large = pygame.font.SysFont("Arial", 40)
font_xl = pygame.font.SysFont("Arial", 60)

class Player(pygame.sprite.Sprite):
    def __init__(self):
        super().__init__()
        self.width = 50
        self.height = 90
        self.image = pygame.Surface((self.width, self.height))
        self.image.fill(RED)
        self.rect = self.image.get_rect()
        self.rect.centerx = SCREEN_WIDTH // 2
        self.rect.bottom = SCREEN_HEIGHT - 20
        self.speed = 8
        self.current_lane = 1  # 0 to NUM_LANES-1

    def update(self):
        keys = pygame.key.get_pressed()
        if keys[pygame.K_LEFT] and self.rect.left > ROAD_X:
            self.rect.x -= self.speed
        if keys[pygame.K_RIGHT] and self.rect.right < ROAD_X + ROAD_WIDTH:
            self.rect.x += self.speed

    def draw(self, surface):
        surface.blit(self.image, self.rect)
        # Add some details to look like a car
        pygame.draw.rect(surface, BLACK, (self.rect.x + 5, self.rect.y + 10, 40, 15)) # Windshield
        pygame.draw.rect(surface, BLACK, (self.rect.x + 5, self.rect.y + 65, 40, 10)) # Rear window
        pygame.draw.rect(surface, YELLOW, (self.rect.x + 2, self.rect.y + 2, 10, 10)) # Headlight L
        pygame.draw.rect(surface, YELLOW, (self.rect.x + 38, self.rect.y + 2, 10, 10)) # Headlight R

class Enemy(pygame.sprite.Sprite):
    def __init__(self, speed_factor):
        super().__init__()
        self.width = 50
        self.height = 90
        self.image = pygame.Surface((self.width, self.height))
        color = random.choice([BLUE, GREEN, ORANGE])
        self.image.fill(color)
        self.rect = self.image.get_rect()
        
        # Spawn in a random lane
        lane = random.randint(0, NUM_LANES - 1)
        lane_x = ROAD_X + (lane * LANE_WIDTH) + (LANE_WIDTH - self.width) // 2
        
        self.rect.x = lane_x
        self.rect.y = -self.height - random.randint(0, 200)
        self.speed = random.randint(4, 7) + speed_factor

    def update(self):
        self.rect.y += self.speed
        if self.rect.top > SCREEN_HEIGHT:
            self.kill()

    def draw(self, surface):
        surface.blit(self.image, self.rect)
        # Simple car details
        pygame.draw.rect(surface, BLACK, (self.rect.x + 5, self.rect.y + 10, 40, 15))
        pygame.draw.rect(surface, BLACK, (self.rect.x + 5, self.rect.y + 65, 40, 10))

class Game:
    def __init__(self):
        self.reset()
        self.running = True
        self.state = "MENU" # MENU, PLAYING, PAUSED, GAMEOVER

    def reset(self):
        self.player = Player()
        self.enemies = pygame.sprite.Group()
        self.all_sprites = pygame.sprite.Group()
        self.all_sprites.add(self.player)
        
        self.score = 0
        self.speed_factor = 0
        self.road_mark_y = 0
        self.spawn_timer = 0

    def handle_input(self):
        for event in pygame.event.get():
            if event.type == pygame.QUIT:
                self.running = False
            
            if event.type == pygame.KEYDOWN:
                if event.key == pygame.K_ESCAPE:
                    self.running = False
                
                if self.state == "MENU":
                    if event.key == pygame.K_SPACE:
                        self.state = "PLAYING"
                
                elif self.state == "PLAYING":
                    if event.key == pygame.K_p:
                        self.state = "PAUSED"
                
                elif self.state == "PAUSED":
                    if event.key == pygame.K_p:
                        self.state = "PLAYING"
                
                elif self.state == "GAMEOVER":
                    if event.key == pygame.K_r:
                        self.reset()
                        self.state = "PLAYING"
                    if event.key == pygame.K_q:
                        self.running = False

    def update(self):
        if self.state == "PLAYING":
            # Increase difficulty over time
            self.score += 1
            if self.score % 500 == 0:
                self.speed_factor += 1

            self.player.update()
            
            # Spawn enemies
            self.spawn_timer += 1
            if self.spawn_timer > max(20, 60 - self.speed_factor * 2):
                if random.random() < 0.5: # Chance to spawn
                    enemy = Enemy(self.speed_factor)
                    
                    # Check for overlap with existing enemies to prevent unfair spawns
                    if not pygame.sprite.spritecollideany(enemy, self.enemies):
                        self.enemies.add(enemy)
                        self.all_sprites.add(enemy)
                        self.spawn_timer = 0
                    else:
                        enemy.kill() # Retry next frame

            self.enemies.update()

            # Collision detection
            if pygame.sprite.spritecollide(self.player, self.enemies, False):
                self.state = "GAMEOVER"

            # Road scrolling
            self.road_mark_y += 5 + self.speed_factor
            if self.road_mark_y >= 40:
                self.road_mark_y = 0

    def draw(self):
        screen.fill(GREEN) # Grass background

        # Draw Road
        pygame.draw.rect(screen, GRAY, (ROAD_X, 0, ROAD_WIDTH, SCREEN_HEIGHT))
        
        # Draw Lane Markers
        for i in range(1, NUM_LANES):
            x = ROAD_X + (i * LANE_WIDTH)
            for y in range(-40, SCREEN_HEIGHT, 40):
                pygame.draw.rect(screen, WHITE, (x - 2, y + self.road_mark_y, 4, 20))
        
        # Draw Road Borders
        pygame.draw.rect(screen, WHITE, (ROAD_X - 5, 0, 5, SCREEN_HEIGHT))
        pygame.draw.rect(screen, WHITE, (ROAD_X + ROAD_WIDTH, 0, 5, SCREEN_HEIGHT))

        if self.state == "MENU":
            self.draw_text_centered("CAR RACING GAME", font_xl, -50)
            self.draw_text_centered("Press SPACE to Start", font_large, 50)
            self.draw_text_centered("Arrows to Move, P to Pause, ESC to Quit", font_small, 100)

        elif self.state == "PLAYING":
            self.player.draw(screen)
            for enemy in self.enemies:
                enemy.draw(screen)
            
            # UI
            score_text = font_small.render(f"Score: {self.score}", True, WHITE)
            screen.blit(score_text, (10, 10))
            speed_text = font_small.render(f"Speed Lvl: {self.speed_factor}", True, WHITE)
            screen.blit(speed_text, (10, 35))

        elif self.state == "PAUSED":
            self.player.draw(screen)
            for enemy in self.enemies:
                enemy.draw(screen)
            
            # Dim screen
            s = pygame.Surface((SCREEN_WIDTH, SCREEN_HEIGHT))
            s.set_alpha(128)
            s.fill(BLACK)
            screen.blit(s, (0,0))
            
            self.draw_text_centered("PAUSED", font_xl, 0)
            self.draw_text_centered("Press P to Resume", font_small, 50)

        elif self.state == "GAMEOVER":
            self.player.draw(screen)
            for enemy in self.enemies:
                enemy.draw(screen)
                
            # Dim screen
            s = pygame.Surface((SCREEN_WIDTH, SCREEN_HEIGHT))
            s.set_alpha(180)
            s.fill(BLACK)
            screen.blit(s, (0,0))
            
            self.draw_text_centered("GAME OVER", font_xl, -50, RED)
            self.draw_text_centered(f"Final Score: {self.score}", font_large, 20)
            self.draw_text_centered("Press R to Restart or Q to Quit", font_small, 80)

        pygame.display.flip()

    def draw_text_centered(self, text, font, y_offset, color=WHITE):
        surface = font.render(text, True, color)
        rect = surface.get_rect(center=(SCREEN_WIDTH // 2, SCREEN_HEIGHT // 2 + y_offset))
        screen.blit(surface, rect)

    def run(self):
        while self.running:
            self.handle_input()
            self.update()
            self.draw()
            clock.tick(FPS)
        
        pygame.quit()
        sys.exit()

if __name__ == "__main__":
    game = Game()
    game.run()
