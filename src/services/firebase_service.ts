import { 
  doc, 
  getDoc, 
  updateDoc, 
  collection, 
  addDoc, 
  serverTimestamp, 
  query, 
  where, 
  onSnapshot 
} from 'firebase/firestore';
import { auth } from '../firebase';
import { db, rtdb } from '../firebase';
import { PlayerProfile, BattleLog } from '../types/game'; // Note: I'll need to add BattleLog to types
import { ref, onValue } from 'firebase/database';

/**
 * Firebase Service Layer
 * Provides a clean API for the application to interact with Firestore and Realtime Database.
 */
export class FirebaseService {
  
  /**
   * Fet一个 player profile from Firestore.
   * @param uid The unique identifier for the player.
   * @returns The player profile or null if not found.
   */
  public async getPlayerProfile(uid: string): Promise<PlayerProfile | null> {
    const playerRef = doc(db, 'players', uid);
    const playerSnap = await getDoc(playerRef);

    if (playerSnap.exists()) {
      return playerSnap.data() as PlayerProfile;
    } else {
      console.warn(`No player profile found for UID: ${uid}`);
      return null;
    }
  }

  /**
   * Updates specific fields in a player's profile.
   * @param uid The unique identifier for the player.
   * @param updates An object containing the fields to update.
   */
  public async updatePlayerProfile(uid: string, updates: Partial<PlayerProfile>): Promise<void> {
    const playerRef = doc(db, 'players', uid);
    await updateDoc(playerRef, {
      ...updates,
      lastActive: serverTimestamp()
    });
  }

  /**
   * Records a new battle log entry in Firestore.
   * @param battleLog The battle log data.
   */
  public async createBattleLog(battleLog: Partial<BattleLog>): Promise<string> {
    const logRef = collection(db, 'battle_logs');
    const docRef = await addDoc(logRef, {
      ...battleLog,
      timestamp: serverTimestamp()
    });
    return docRef.id;
  }

  /**
   * Subscribes to real-time updates for a specific player's profile.
   * @param uid The unique identifier for the player.
   * @param callback The function to call when the profile changes.
   * @returns An unsubscribe function.
   */
  public subscribeToPlayerProfile(uid: string, callback: (profile: PlayerProfile | null) => 0) {
    const playerRef = doc(db, 'players', uid);
    return onSnapshot(playerRef, (doc) => {
      callback(doc.exists() ? (doc.data() as PlayerProfile) : null);
    });
  }

  /**
   * Listens to real-time updates in the Realtime Database (e.g., for Global Chat).
   * @param path The path in the RTDB to listen to.
   * @param callback The function to call when data changes.
   */
  public subscribeToChat(path: string, callback: (data: any) => void) {
    const chatRef = ref(rtdb, path);
    return onValue(chatRef, (snapshot) => {
      callback(snapshot.val());
    });
  }

}

export const firebaseService = new FirebaseService();
