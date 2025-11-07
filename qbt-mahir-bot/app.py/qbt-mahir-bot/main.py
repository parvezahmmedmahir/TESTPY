import os
import time
from qbittorrentapi import Client

# qBittorrent connection details - CHANGE THESE to your own settings
QBITTORRENT_HOST = 'localhost'
QBITTORRENT_PORT = 8080
QBITTORRENT_USER = 'admin'
QBITTORRENT_PASS = 'adminadmin'

# Folders to monitor
TORRENT_DIR = os.path.join(os.path.dirname(__file__), 'torrents_to_add')
ADDED_DIR = os.path.join(os.path.dirname(__file__), 'added_torrents')

def main():
    """
    Main function to run the qBittorrent bot.
    """
    print("Starting qBittorrent Mahir Bot...")

    # Create folders if they don't exist
    if not os.path.exists(TORRENT_DIR):
        os.makedirs(TORRENT_DIR)
        print(f"Created directory: {TORRENT_DIR}")
    if not os.path.exists(ADDED_DIR):
        os.makedirs(ADDED_DIR)
        print(f"Created directory: {ADDED_DIR}")

    # Connect to qBittorrent
    try:
        client = Client(
            host=QBITTORRENT_HOST,
            port=QBITTORRENT_PORT,
            username=QBITTORRENT_USER,
            password=QBITTORRENT_PASS,
        )
        print(f"Successfully connected to qBittorrent v{client.app.version}")
    except Exception as e:
        print(f"Failed to connect to qBittorrent: {e}")
        print("Please check your connection details in app.py and ensure qBittorrent is running.")
        return

    # Main loop to monitor for torrents
    while True:
        print(f"Scanning for torrents in: {TORRENT_DIR}")
        torrent_files = [f for f in os.listdir(TORRENT_DIR) if f.endswith('.torrent')]

        if not torrent_files:
            print("No new torrents found.")
        else:
            for torrent_file in torrent_files:
                torrent_path = os.path.join(TORRENT_DIR, torrent_file)
                print(f"Found new torrent: {torrent_file}")
                try:
                    with open(torrent_path, 'rb') as f:
                        client.torrents_add(torrent_files=f)
                    
                    print(f"Successfully added torrent: {torrent_file}")
                    
                    # Move the torrent file to the added directory
                    os.rename(torrent_path, os.path.join(ADDED_DIR, torrent_file))
                    print(f"Moved torrent file to: {ADDED_DIR}")

                except Exception as e:
                    print(f"Failed to add torrent {torrent_file}: {e}")

        # Wait for 10 seconds before scanning again
        print("Waiting for 10 seconds...")
        time.sleep(10)

if __name__ == '__main__':
    main()
